import usePortfolioContent from "../hooks/usePortfolioContent";
import { PortfolioContext } from "./portfolioContextValue";
export function PortfolioProvider({ children, initialContent }) {
 const portfolio = usePortfolioContent(initialContent);
 return <PortfolioContext.Provider value={portfolio}>{children}</PortfolioContext.Provider>;
}
