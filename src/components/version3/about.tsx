import { dictionaries, type Locale } from "@/lib/i18n";
import { Frame, Write } from "./frame";

const plain = (text: string) => text.replaceAll("*", "");

export function V3About({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const lists = [
    { title: t.servicesTitle, items: t.services, ordered: false },
    { title: t.processTitle, items: t.process, ordered: true },
  ];
  return (
    <Frame locale={locale} page="about">
      <h1 className="text about-title">{plain(t.aboutTitle)}</h1>
      <div className="columns">
        {t.aboutText.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {lists.map(({ title, items, ordered }) => {
        const List = ordered ? "ol" : "ul";
        return (
          <section key={title} className="list">
            <h2>{plain(title)}</h2>
            <List>
              {items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </List>
          </section>
        );
      })}
      <p id="contact" className="text on">
        <Write locale={locale} />
      </p>
    </Frame>
  );
}
