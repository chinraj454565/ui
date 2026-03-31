import { IDynamicLink } from "@/api/clients/DynamicLinkClient";
import Link from "next/link";

const FooterLinkSection = ({
  title,
  links,
  isLoading,
  children,
}: {
  title: string;
  links: IDynamicLink[];
  isLoading: boolean;
  children?: React.ReactNode;
}) => {
  if (!isLoading && links.length === 0 && !children) return null;

  return (
    <div>
      <h3 className="font-bold mb-4">{title}</h3>
      {links.length > 0 && (
        <ul className="space-y-2">
          {links
            .filter((link) => link.url)
            .map((link) => {
              const isExternal =
                link.url.startsWith("http") ||
                link.url.startsWith("mailto:");
              return (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    {...(isExternal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {link.text}
                  </Link>
                </li>
              );
            })}
        </ul>
      )}
      {children}
    </div>
  );
};

export default FooterLinkSection;
