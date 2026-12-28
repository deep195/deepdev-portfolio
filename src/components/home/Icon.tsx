import { icons, type IconName } from "@/data/icons";

export default function Icon({ name }: { name: IconName }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}
