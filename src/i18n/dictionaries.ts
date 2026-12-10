import uz from "@messages/uz.json";
import ru from "@messages/ru.json";
import type { Locale } from "./config";

export type Dictionary = typeof uz;

const dictionaries: Record<Locale, Dictionary> = { uz, ru };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
