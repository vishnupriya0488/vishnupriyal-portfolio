import { z } from "zod";

export const contactTopics = ["Job opportunity", "Project", "Just saying hi"] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name" })
    .max(100, { message: "Keep your name under 100 characters" }),
  email: z
    .string()
    .trim()
    .max(255, { message: "That email is too long" })
    .pipe(z.email({ message: "Enter a valid email address" })),
  topic: z.enum(contactTopics),
  message: z
    .string()
    .trim()
    .min(10, { message: "Tell me a little more (10 characters or more)" })
    .max(1500, { message: "Keep it under 1500 characters" }),
  /** Honeypot: people never see it, bots fill it in. */
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactField = "name" | "email" | "message";
