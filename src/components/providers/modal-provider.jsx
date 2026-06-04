"use client";

import { createContext, useCallback, useContext, useState } from "react";
import DonateModal from "@/components/ui/donate-modal";
import EventModal from "@/components/ui/event-modal";
import ImageModal from "@/components/ui/image-modal";

const ModalContext = createContext(null);

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModals must be used inside <ModalProvider>");
  }
  return ctx;
}

export default function ModalProvider({ children }) {
  const [donateOpen, setDonateOpen] = useState(false);
  const [eventState, setEventState] = useState({ open: false, event: null });
  const [imageState, setImageState] = useState({
    open: false,
    src: null,
    alt: null,
    caption: null,
  });

  const openDonate = useCallback(() => setDonateOpen(true), []);
  const closeDonate = useCallback(() => setDonateOpen(false), []);

  const openEvent = useCallback(
    (event) => setEventState({ open: true, event }),
    [],
  );
  const closeEvent = useCallback(
    () => setEventState((s) => ({ ...s, open: false })),
    [],
  );

  const openImage = useCallback(
    (payload) => setImageState({ open: true, ...payload }),
    [],
  );
  const closeImage = useCallback(
    () => setImageState((s) => ({ ...s, open: false })),
    [],
  );

  const value = { openDonate, openEvent, openImage };

  return (
    <ModalContext.Provider value={value}>
      {children}
      <DonateModal open={donateOpen} onClose={closeDonate} />
      <EventModal
        open={eventState.open}
        event={eventState.event}
        onClose={closeEvent}
      />
      <ImageModal
        open={imageState.open}
        src={imageState.src}
        alt={imageState.alt}
        caption={imageState.caption}
        onClose={closeImage}
      />
    </ModalContext.Provider>
  );
}
