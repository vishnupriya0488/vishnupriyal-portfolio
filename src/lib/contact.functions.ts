import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { saveAndNotify } = await import("./contact.server");
    return saveAndNotify(data);
  });
