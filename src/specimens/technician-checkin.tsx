"use client";

import * as React from "react";
import { ChevronLeft } from "lucide-react";
import { Alert } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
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
import { Textarea } from "../components/ui/textarea";
import { GuidedFlow, GuidedStepComplete } from "../patterns/guided-flow";
import type { SpecimenState } from "./types";

const stepLabels = ["Arrival", "Work performed", "Customer sign-off"];

/**
 * Canonical guided flow, sized for a technician on a phone in a plant room.
 *
 * One job owns the screen. Progress states how much is left. Targets use the
 * touch control size rather than the compact workbench size, the primary
 * action names what it does, and Back is always present so a wrong tap costs
 * one tap. Validation appears next to the field it blocks and says what to do.
 *
 * This is the same product as the workbench specimens, seen from the other
 * end: the numbers this screen records are the line items on WO-4821.
 */
export function TechnicianCheckinSpecimen({ state = "default" }: { state?: SpecimenState }) {
  const showError = state === "error";

  return (
    <GuidedFlow
      step={2}
      totalSteps={3}
      stepLabels={stepLabels}
      title="What did you do on site?"
      description="Recorded against WO-4821 · Northgate Medical Center, rooftop unit 3."
      secondaryAction={
        <Button variant="ghost" size="touch">
          <ChevronLeft aria-hidden />
          Back
        </Button>
      }
      primaryAction={
        <Button variant="primary" size="touch">
          Save and get signature
        </Button>
      }
    >
      <GuidedStepComplete title="Arrival confirmed at 13:04">
        Logged at the site geofence. Dispatch has been notified.
      </GuidedStepComplete>

      {showError && (
        <Alert tone="danger" title="Two entries need attention">
          The customer signature step cannot open until labor hours and the resolution are
          recorded.
        </Alert>
      )}

      <Field invalid={showError}>
        <FieldLabel>Labor hours</FieldLabel>
        <FieldControl>
          <Input
            className="h-[var(--ds-control-touch)] text-base"
            inputMode="decimal"
            defaultValue={showError ? "" : "1.5"}
            placeholder="0.0"
          />
        </FieldControl>
        <FieldDescription>
          Time on site since 13:04. Travel is recorded separately.
        </FieldDescription>
        {showError && <FieldError>Enter the hours worked, to the nearest quarter hour.</FieldError>}
      </Field>

      <Field invalid={showError}>
        <FieldLabel>What did you find and fix?</FieldLabel>
        <FieldControl>
          <Textarea
            className="text-base"
            rows={4}
            placeholder="Compressor locked out on high head pressure…"
            defaultValue={showError ? "" : "Compressor locked out on high head pressure."}
          />
        </FieldControl>
        <FieldDescription>The customer sees this on the invoice.</FieldDescription>
        {showError && (
          <FieldError>
            Describe the resolution. One sentence is enough — this is what the customer signs
            for.
          </FieldError>
        )}
      </Field>

      <Card>
        <CardContent className="space-y-[var(--ds-space-4)] pt-[var(--ds-space-4)]">
          <p className="text-sm font-medium">Parts used</p>
          <PartRow id="contactor" label="Compressor contactor, 40 A" detail="On the truck" checked />
          <PartRow id="refrigerant" label="Refrigerant R-410A, 4 lb" detail="On the truck" checked />
          <PartRow id="filter" label="Filter drier" detail="Not stocked — order required" />
          <Button variant="secondary" size="touch" className="w-full">
            Add a part
          </Button>
        </CardContent>
      </Card>

      {/*
        A choice, so it is a radio group — not two buttons that look chosen.
        The touch target is the whole row, not the 16 px control.
      */}
      <fieldset className="min-w-0">
        <legend className="text-sm font-medium">Is the unit back in service?</legend>
        <p className="mt-1 text-sm text-[var(--ds-muted)]">
          Answering no keeps the job open and notifies dispatch immediately.
        </p>
        <RadioGroup className="mt-[var(--ds-space-3)]">
          <ServiceStateOption value="running" label="Yes, running" />
          <ServiceStateOption
            value="down"
            label="No, still down"
            detail="Dispatch is paged and the window stays reserved."
          />
        </RadioGroup>
      </fieldset>
    </GuidedFlow>
  );
}

function ServiceStateOption({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail?: string;
}) {
  const id = React.useId();
  return (
    <div className="flex min-h-[var(--ds-control-touch)] items-start gap-[var(--ds-space-3)] rounded-[var(--ds-radius-control)] border border-[var(--ds-border-control)] p-[var(--ds-space-3)]">
      <RadioGroupItem id={id} value={value} className="mt-0.5 size-5" />
      <div className="min-w-0">
        <Label htmlFor={id}>{label}</Label>
        {detail && <p className="mt-1 text-sm text-[var(--ds-muted)]">{detail}</p>}
      </div>
    </div>
  );
}

function PartRow({
  id,
  label,
  detail,
  checked,
}: {
  id: string;
  label: string;
  detail: string;
  checked?: boolean;
}) {
  return (
    <div className="flex items-start gap-[var(--ds-space-3)]">
      <Checkbox id={id} defaultChecked={checked} className="mt-0.5 size-5" />
      <div className="min-w-0">
        <Label htmlFor={id}>{label}</Label>
        <p className="mt-1 text-sm text-[var(--ds-muted)]">{detail}</p>
      </div>
    </div>
  );
}
