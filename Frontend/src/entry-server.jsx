import { StaticRouter } from "react-router-dom";
import { renderToPipeableStream } from "react-dom/server";
import { PassThrough } from "node:stream";
import App from "./App";
export { routes, getPageMeta } from "./data/pageMeta";
import { sanityConfigured } from "./sanity/config";
import { mapPortfolioData } from "./utils/mapSanityData";

export async function loadPublishedContent() {
  if (sanityConfigured) {
    try {
      const { readPortfolio } = await import("./utils/portfolioResource");
      return mapPortfolioData(await readPortfolio());
    } catch (error) {
      console.warn("Sanity unavailable during prerender. Using saved portfolio.", error.message);
    }
  }
  return mapPortfolioData();
}

export function render(pathname, initialContent){return new Promise((resolve,reject)=>{
 const output=new PassThrough();const chunks=[];let error=null;
 output.on("data",chunk=>chunks.push(chunk));output.on("end",()=>{clearTimeout(timer);if(error)reject(error);else resolve(Buffer.concat(chunks).toString());});
 const stream=renderToPipeableStream(<StaticRouter location={pathname}><App initialContent={initialContent} /></StaticRouter>,{onAllReady(){stream.pipe(output);},onShellError:reject,onError(err){error=err;}});
 const timer=setTimeout(()=>{stream.abort();reject(new Error(`Prerender timeout: ${pathname}`));},15000);
});}
