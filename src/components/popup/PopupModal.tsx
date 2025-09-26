"use client";
import { api } from "@/api";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Modal } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export default function PopupModal() {
  const [opened, setOpened] = useState(false);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [web, setWeb] = useState<any>(null);
  const [mobile, setMobile] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      api.popupModal.getActive("WEB"),
      api.popupModal.getActive("MOBILE"),
    ]).then(([w, m]) => {
      if (!mounted) return;
      setWeb(w?.data);
      setMobile(m?.data);
      const hasAny = !!w?.data || !!m?.data;
      setOpened(hasAny);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const active = useMemo(
    () => (isMobile ? mobile : web),
    [isMobile, web, mobile]
  );

  if (!active) return null;

  return (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      withCloseButton
      fullScreen={!!isMobile}
      size="auto"
      padding="md"
      title={active.title}
    >
      <div className="flex flex-col items-center gap-3">
        <Image
          src={active.asset}
          alt={active.title}
          width={isMobile ? 320 : 640}
          height={isMobile ? 320 : 640}
          style={{
            height: "auto",
            width: "100%",
            maxWidth: isMobile ? 320 : 640,
          }}
        />
        {active.link ? (
          <a
            href={active.link}
            className="text-pink-600 underline"
            onClick={() => setOpened(false)}
          >
            Learn more
          </a>
        ) : null}
      </div>
    </Modal>
  );
}
