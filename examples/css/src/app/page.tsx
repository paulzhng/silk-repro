"use client";
import React, { useEffect, useState } from "react";

import "./page.css";
import { ExampleBottomSheet } from "@/components/BottomSheet/ExampleBottomSheet";
import { ExampleToast } from "@/components/Toast/ExampleToast";
import { ExampleSheetWithKeyboard } from "@/components/SheetWithKeyboard/ExampleSheetWithKeyboard";
import { ExampleSheetWithDetent } from "@/components/SheetWithDetent/ExampleSheetWithDetent";
import { ExampleDetachedSheet } from "@/components/DetachedSheet/ExampleDetachedSheet";
import { ExampleTopSheet } from "@/components/TopSheet/ExampleTopSheet";
import { ExampleLongSheet } from "@/components/LongSheet/ExampleLongSheet";
import { ExamplePage } from "@/components/Page/ExamplePage";
import { ExamplePageFromBottom } from "@/components/PageFromBottom/ExamplePageFromBottom";
import { ExampleSheetWithStacking } from "@/components/SheetWithStacking/ExampleSheetWithStacking";
import { ExampleSidebar } from "@/components/Sidebar/ExampleSidebar";
import { ExampleCard } from "@/components/Card/ExampleCard";

export default function Home() {
  const [size, setSize] = useState<{
    width: number,
    height: number,
  }>({
    width: 0,
    height: 0,
  });
  useEffect(() => {
    setInterval(() => {
      console.log("setting size");
    setSize((size) => (size.width === 0 ? {
        width: 500,
        height: 500,
      } : {
        width: 0,
        height: 0,
      }));
    }, 2000);
  }, []);

  return (
    <main className="Home-main">
      <iframe src="/repro" width={size.width} height={size.height} />

      <div className="Home-topBar">
        <div className="Home-topBarContent">Silk</div>
      </div>
    </main>
  );
}
