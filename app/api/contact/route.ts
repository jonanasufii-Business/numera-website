import { handleSubmission } from "@/lib/submissions/handler";
import { contactSchema } from "@/lib/submissions/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  return handleSubmission(req, "contact", contactSchema);
}
