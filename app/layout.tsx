import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"DataQuest Academy | MCQ Practice",description:"Subject-wise data analytics MCQ practice portal."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
