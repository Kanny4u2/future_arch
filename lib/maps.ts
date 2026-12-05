/** "+44 74403 26461" -> "tel:+447440326461" */
export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
