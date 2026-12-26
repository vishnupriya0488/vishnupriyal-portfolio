import { notifyOwner } from "@lovable.dev/email-js";
import type { z } from "zod";

import type { contactSchema } from "./contact";

export async function saveAndNotify(data: z.output<typeof contactSchema>) {
  const { name, email, topic, message, trap } = data;
  const id = crypto.randomUUID();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin
    .from("contact_submissions")
    .insert({ id, name, email, topic, message });
  if (error) {
    console.error("contact insert failed", error.message);
    return { ok: false as const };
  }
  if (trap) return { ok: true as const }; // a bot: stored, not emailed
  await notifyOwner(
    {
      subject: "New portfolio contact message",
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
      replyTo: email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"] ?? "", idempotencyKey: `contact-${id}` },
  );
  return { ok: true as const };
}
