import { Header } from "./Header";
import { Footer } from "./Footer";
import { Cookie } from "./Cookie";
export function Shell({ children }: { children: React.ReactNode }) {
  return (<><Header />{children}<Footer /><Cookie /></>);
}
