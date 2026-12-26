import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageTitle } from "@/components/shell/reveal";
import { Page } from "@/components/shell/transition";
import { contactSchema, contactTopics, type ContactField } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";
import { pageHead, profile } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Send Vishnupriya a message about a data analyst role or project."),
  component: Contact,
});

const empty = { name: "", email: "", message: "", trap: "" };
type Errors = Partial<Record<ContactField, string>>;

function Field({
  name,
  label,
  value,
  error,
  onChange,
  multiline,
  type = "text",
  autoComplete,
}: {
  name: ContactField;
  label: string;
  value: string;
  error: string | undefined;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  const shared = {
    id: name,
    name,
    value,
    placeholder: " ",
    "aria-invalid": !!error,
    "aria-describedby": error ? `${name}-error` : undefined,
    className: cn(
      "peer w-full rounded-2xl border border-input bg-background/60 px-4 pb-2.5 pt-6 text-base transition-colors focus:border-glow focus:outline-hidden",
      error && "border-destructive",
    ),
  };
  return (
    <motion.div animate={error ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }} transition={{ duration: 0.4 }}>
      <div className="relative">
        {multiline ? (
          <textarea {...shared} rows={5} maxLength={1500} onChange={(e) => onChange(e.target.value)} />
        ) : (
          <input
            {...shared}
            type={type}
            autoComplete={autoComplete}
            maxLength={name === "name" ? 100 : 255}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
        <label
          htmlFor={name}
          className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-muted-foreground transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-glow"
        >
          {label}
        </label>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${name}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden px-2 pt-1 text-sm text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const confetti = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const reach = 110 + (i % 4) * 34;
  return {
    x: Math.cos(angle) * reach,
    y: Math.sin(angle) * reach,
    color: ["bg-rose", "bg-amber-glow", "bg-aqua", "bg-lime-glow"][i % 4],
    round: i % 3 === 0,
  };
});

function Success({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      role="status"
      className="glass relative flex min-h-96 flex-col items-center justify-center overflow-hidden rounded-3xl p-8 text-center"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <motion.span
        aria-hidden
        className="absolute"
        initial={{ x: -260, y: 120, rotate: 0, opacity: 0 }}
        animate={{ x: [-260, 0, 300], y: [120, -40, -220], opacity: [0, 1, 0] }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      >
        <Send className="size-12 text-glow" />
      </motion.span>
      <div className="relative">
        {confetti.map((bit, i) => (
          <motion.span
            key={i}
            aria-hidden
            className={cn("absolute left-1/2 top-1/2 size-2", bit.color, bit.round && "rounded-full")}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{ x: bit.x, y: bit.y, opacity: [0, 1, 0], scale: 1, rotate: 260 }}
            transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
          />
        ))}
        <svg viewBox="0 0 80 80" className="size-24" aria-hidden>
          <motion.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="var(--glow)"
            strokeWidth="4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          />
          <motion.path
            d="M24 41l11 11 22-24"
            fill="none"
            stroke="var(--glow)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.15, duration: 0.4 }}
          />
        </svg>
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
        <h2 className="mt-6 text-3xl font-extrabold">Message sent</h2>
        <p className="mt-2 text-muted-foreground">Thank you for getting in touch.</p>
        <button
          type="button"
          onClick={onReset}
          className="glass mt-6 rounded-full px-6 py-3 text-sm font-semibold hover:border-glow"
        >
          Send another message
        </button>
      </motion.div>
    </motion.div>
  );
}

function Contact() {
  const send = useServerFn(sendContactMessage);
  const [values, setValues] = useState(empty);
  const [topic, setTopic] = useState<(typeof contactTopics)[number]>("Job opportunity");
  const [errors, setErrors] = useState<Errors>({});
  const mutation = useMutation({
    mutationFn: async (data: Parameters<typeof send>[0]) => {
      const result = await send(data);
      if (!result.ok) throw new Error("not saved");
      return result;
    },
  });

  const set = (field: keyof typeof empty) => (value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse({ ...values, topic });
    if (!parsed.success) {
      const found: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as ContactField;
        found[field] ??= issue.message;
      }
      setErrors(found);
      document.getElementById(String(parsed.error.issues[0]?.path[0]))?.focus();
      return;
    }
    mutation.mutate({ data: parsed.data });
  };

  return (
    <Page path="/contact" className="justify-start lg:justify-center">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1fr] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <PageTitle
            eyebrow="Contact"
            title="Tell me about the role"
            lead="Send a few lines about the job or project and how to reach you."
            className="mb-4"
          />
          <p className="text-sm text-muted-foreground">Based in {profile.location}.</p>
        </div>

        <div className="min-w-0">
          {mutation.isSuccess ? (
            <Success
              onReset={() => {
                setValues(empty);
                mutation.reset();
              }}
            />
          ) : (
            <motion.form
              noValidate
              onSubmit={submit}
              className="glass space-y-4 rounded-3xl p-5 sm:p-7"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              <fieldset>
                <legend className="mb-2 text-xs font-semibold text-muted-foreground">This is about</legend>
                <div className="flex flex-wrap gap-2">
                  {contactTopics.map((name) => (
                    <label key={name} className="relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold has-focus-visible:outline-2 has-focus-visible:outline-ring">
                      <input
                        type="radio"
                        name="topic"
                        checked={topic === name}
                        onChange={() => setTopic(name)}
                        className="sr-only"
                      />
                      {topic === name && (
                        <motion.span layoutId="topic-pill" className="absolute inset-0 rounded-full bg-glow" />
                      )}
                      <span className={cn("relative", topic === name ? "text-primary-foreground" : "text-muted-foreground")}>
                        {name}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <Field name="name" label="Your name" autoComplete="name" value={values.name} error={errors.name} onChange={set("name")} />
              <Field name="email" label="Your email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={set("email")} />
              <Field name="message" label="Message" multiline value={values.message} error={errors.message} onChange={set("message")} />
              <p className="text-right font-mono text-xs text-muted-foreground">{values.message.length}/1500</p>
              <div className="absolute -left-[9999px]" aria-hidden>
                <label>
                  Company
                  <input tabIndex={-1} autoComplete="off" value={values.trap} onChange={(e) => set("trap")(e.target.value)} />
                </label>
              </div>
              {mutation.isError && (
                <p role="alert" className="text-sm text-destructive">
                  Your message wasn't sent. Please try again in a moment.
                </p>
              )}
              <motion.button
                type="submit"
                disabled={mutation.isPending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="shadow-glow flex w-full items-center justify-center gap-2 rounded-full bg-glow py-4 font-bold text-primary-foreground disabled:opacity-70"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="size-5 animate-spin" /> Sending
                  </>
                ) : (
                  <>
                    Send message <Send className="size-4" />
                  </>
                )}
              </motion.button>
            </motion.form>
          )}
        </div>
      </div>
    </Page>
  );
}
