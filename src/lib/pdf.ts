import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import path from 'path';
import { pathToFileURL } from 'url';

/**
 * Extract text from PDF using local pdfjs-dist library.
 * No AI used for extraction.
 */
export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
    try {
        console.log("Starting PDF extraction (local)...");

        // Use absolute file:// URL for the worker on Windows to satisfy ESM loader
        if (pdfjs.GlobalWorkerOptions) {
            const workerPath = path.join(process.cwd(), 'node_modules', 'pdfjs-dist', 'legacy', 'build', 'pdf.worker.mjs');
            pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(workerPath).toString();
        }


        const data = new Uint8Array(buffer);
        const loadingTask = pdfjs.getDocument({
            data: data,
            useSystemFonts: true,
        });




        const pdf = await loadingTask.promise;
        let fullText = "";

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();

            // Extract text items and join them
            // @ts-expect-error - textContent.items type can be complex across different pdfjs versions
            const pageItems: Array<{ str: string }> = textContent.items;
            const pageText = pageItems
                .map((item) => item.str || "")
                .join(" ");


            fullText += pageText + "\n";
        }

        return fullText;
    } catch (error) {
        console.error("Local PDF Parsing Error:", error);
        return "";
    }
}
