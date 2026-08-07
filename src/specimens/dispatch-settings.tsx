"use client";

import * as React from "react";
import { Alert } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "../components/ui/field";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Skeleton } from "../components/ui/skeleton";
import { Switch } from "../components/ui/switch";
import { Textarea } from "../components/ui/textarea";
import {
  SettingsNavItem,
  SettingsPage,
  SettingsRow,
  SettingsSection,
} from "../patterns/settings-page";
import type { SpecimenState } from "./types";

/**
 * Canonical settings workbench.
 *
 * Each section is a complete job with its own explanation and its own save,
 * so nothing depends on a single distant submit button. Labels are persistent,
 * help is inline before it is ever a tooltip, and validation names the fix
 * rather than the failure.
 *
 * The destructive section is separated, describes the consequence in the
 * section itself, and requires typed confirmation — no lone red button.
 */
export function DispatchSettingsSpecimen({ state = "default" }: { state?: SpecimenState }) {
  const showError = state === "error";

  if (state === "loading") {
    return <DispatchSettingsLoading />;
  }

  return (
    <SettingsPage
      title="Dispatch settings"
      description="How jobs are scheduled, assigned, and escalated for the Seattle branch."
      nav={
        <>
          <SettingsNavItem href="#scheduling" active>
            Scheduling
          </SettingsNavItem>
          <SettingsNavItem href="#assignment">Assignment</SettingsNavItem>
          <SettingsNavItem href="#notifications">Notifications</SettingsNavItem>
          <SettingsNavItem href="#branch">Branch</SettingsNavItem>
        </>
      }
    >
      <SettingsSection
        id="scheduling"
        title="Scheduling"
        description="Applies to every work order created for this branch."
        footer={
          <>
            <p className="text-sm text-[var(--ds-muted)]">Last saved by A. Reyes on Aug 5.</p>
            <div className="flex items-center gap-[var(--ds-space-2)]">
              <Button variant="ghost">Discard</Button>
              <Button variant="primary">Save scheduling</Button>
            </div>
          </>
        }
      >
        <Field>
          <FieldLabel>Default job window</FieldLabel>
          {/*
            FieldControl wraps the trigger, not the Select root: the root
            renders no DOM node, so an id handed to it would leave the label
            pointing at nothing.
          */}
          <Select defaultValue="2h">
            <FieldControl>
              <SelectTrigger className="max-w-[var(--ds-measure-form)]">
                <SelectValue />
              </SelectTrigger>
            </FieldControl>
            <SelectContent>
              <SelectItem value="1h">1 hour</SelectItem>
              <SelectItem value="2h">2 hours</SelectItem>
              <SelectItem value="4h">4 hours</SelectItem>
              <SelectItem value="day">Full day</SelectItem>
            </SelectContent>
          </Select>
          <FieldDescription>
            The arrival window shown to customers. Technicians still see the exact dispatch time.
          </FieldDescription>
        </Field>

        <Field invalid={showError}>
          <FieldLabel>Travel buffer between jobs</FieldLabel>
          <FieldControl>
            <Input
              className="max-w-[12rem]"
              inputMode="numeric"
              defaultValue={showError ? "0" : "25"}
            />
          </FieldControl>
          <FieldDescription>Minutes reserved between consecutive jobs.</FieldDescription>
          {showError && (
            <FieldError>
              Enter at least 10 minutes. A zero buffer causes overlapping arrival windows for
              technicians with more than three jobs a day.
            </FieldError>
          )}
        </Field>

        <fieldset className="min-w-0">
          <legend className="text-sm font-medium">Overtime scheduling</legend>
          <p className="mt-1 text-sm text-[var(--ds-muted)]">
            What dispatch may do when a job cannot fit inside the working day.
          </p>
          <RadioGroup defaultValue="ask" className="mt-[var(--ds-space-3)]">
            <ChoiceRow
              value="ask"
              label="Ask a dispatcher first"
              description="The job stays unassigned until someone approves the overtime."
            />
            <ChoiceRow
              value="auto-urgent"
              label="Schedule automatically for urgent jobs"
              description="Standard and low priority jobs still wait for approval."
            />
            <ChoiceRow
              value="never"
              label="Never schedule overtime"
              description="Jobs roll to the next working day."
            />
          </RadioGroup>
        </fieldset>
      </SettingsSection>

      <SettingsSection
        id="notifications"
        title="Notifications"
        description="These take effect immediately — there is nothing to save."
      >
        <SettingsRow
          label="Notify the customer when a technician is dispatched"
          description="Sends the arrival window and the technician's first name."
          control={<Switch defaultChecked />}
        />
        <SettingsRow
          label="Escalate blocked jobs after 2 hours"
          description="Pages the on-call supervisor if a job stays blocked."
          control={<Switch defaultChecked />}
        />
        <SettingsRow
          label="Daily unassigned digest"
          description="One summary at 06:00 listing jobs with no technician."
          control={<Switch />}
        />
      </SettingsSection>

      <SettingsSection
        id="branch"
        title="Delete this branch"
        description="Removes the Seattle branch, its dispatch rules, and its saved views. Work orders and invoices are retained for seven years and stay available in reporting."
        tone="danger"
        footer={
          <>
            <p className="text-sm text-[var(--ds-muted)]">
              3 dispatchers and 11 technicians would lose access.
            </p>
            <Button variant="destructive" disabled>
              Delete branch
            </Button>
          </>
        }
      >
        <Alert tone="warning" title="This cannot be undone">
          Reassign the branch&apos;s 148 open work orders before deleting it.
        </Alert>
        <Field>
          <FieldLabel>Type the branch name to confirm</FieldLabel>
          <FieldControl>
            <Input className="max-w-[var(--ds-measure-form)]" placeholder="Seattle" />
          </FieldControl>
        </Field>
      </SettingsSection>

      <SettingsSection
        id="assignment"
        title="Assignment notes"
        description="Shown to dispatchers when they assign a job in this branch."
        footer={
          <div className="ml-auto flex items-center gap-[var(--ds-space-2)]">
            <Button variant="ghost">Discard</Button>
            <Button variant="primary">Save notes</Button>
          </div>
        }
      >
        <Field>
          <FieldLabel>Dispatcher guidance</FieldLabel>
          <FieldControl>
            <Textarea
              className="max-w-[var(--ds-measure-form)]"
              rows={4}
              defaultValue={
                "Medical sites require a badged technician. Check the agreement tier before promising same-day service."
              }
            />
          </FieldControl>
          <FieldDescription>Plain text, up to 500 characters.</FieldDescription>
        </Field>
        <div className="flex items-start gap-[var(--ds-space-3)]">
          <Checkbox id="require-ack" defaultChecked />
          <div className="min-w-0">
            <Label htmlFor="require-ack">Require dispatchers to acknowledge this guidance</Label>
            <p className="mt-1 text-sm text-[var(--ds-muted)]">
              Asked once per shift, not once per job.
            </p>
          </div>
        </div>
      </SettingsSection>
    </SettingsPage>
  );
}

/** Radio plus its own explanation. The label and the description are both clickable. */
function ChoiceRow({
  value,
  label,
  description,
}: {
  value: string;
  label: string;
  description: string;
}) {
  const id = React.useId();
  const descriptionId = `${id}-description`;
  return (
    <div className="flex items-start gap-[var(--ds-space-3)]">
      <RadioGroupItem id={id} value={value} aria-describedby={descriptionId} className="mt-0.5" />
      <div className="min-w-0">
        <Label htmlFor={id}>{label}</Label>
        <p id={descriptionId} className="mt-1 text-sm text-[var(--ds-muted)]">
          {description}
        </p>
      </div>
    </div>
  );
}

function DispatchSettingsLoading() {
  return (
    <SettingsPage title="Dispatch settings">
      <div aria-busy="true" aria-live="polite" className="space-y-[var(--ds-space-6)]">
        <span className="sr-only">Loading dispatch settings</span>
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    </SettingsPage>
  );
}
