import { Shell } from "@/components/Shell"; import { Hero } from "@/components/PageParts"; import { ContactForm } from "@/components/ContactForm";
export const metadata = { title: "Contact | TxnSentinel" };
export default () => <Shell><Hero kicker="Contact" title="Talk to the TxnSentinel team" sub="Questions, partnerships or support. We'll reply within one business day." cta={false} />
  <section className="wrap max-w-2xl py-20"><ContactForm /></section></Shell>;
