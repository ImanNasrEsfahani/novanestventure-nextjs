// import Footer from '../../components/home/Footer';
import Navbar from '../../components/common/Navbar';
// import ScrollUpButton from '../../components/common/ScrollUpButton';
import { dir } from 'i18next'
import { languages } from 'app/i18n/setting'
import './globals.css';
import { useLang } from 'stores/langStore';
// import { EB_Garamond } from 'next/font/google'


import LangInitializer from './LangInitializer';

import { CookiesProvider } from 'react-cookie';

console.log("Iman layout");

export async function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}


export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {


  const { lang } = await params;

  // const i18next = require("i18next");

  // i18next.loadLanguages(["en", "fa"]);

  useLang.setState({
    lang: lang
  })

  

  // const { rendered } = useLang.getState();
	console.log("Iman: layout vefore return");

  return (
    <html lang={lang} dir={dir(lang)}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
      	
          <LangInitializer lang={lang} />
      		{/* <Navbar lang={lang} > */}
            <main className='mx-auto'>
            	{children}
          	</main>
          	{/* <Footer lang={lang} />  */}
        {/* <ScrollUpButton /> */}
      {/* </Navbar> */}

      </body>
    </html>
  );
}