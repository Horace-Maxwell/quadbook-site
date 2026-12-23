import { messages } from "@/i18n/messages";
import { fillPlaceholders } from "./placeholders";

export const getHomeCopy = () => fillPlaceholders(messages.home);
export type HomeCopy = Awaited<ReturnType<typeof getHomeCopy>>;

export const getFaqEntries = () => fillPlaceholders(messages.faq.items);
export type FaqEntry = Awaited<ReturnType<typeof getFaqEntries>>[number];
