import { Button as RootButton } from "@byronwade/design";
import { ActivityFeed } from "@byronwade/design/components";
import { Button as PrimitiveButton } from "@byronwade/design/components/ui";
import { AppShell } from "@byronwade/design/patterns";

const primitiveContract: typeof PrimitiveButton = RootButton;
const publicContract = [primitiveContract, ActivityFeed, AppShell] as const;

void publicContract;
