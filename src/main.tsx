import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { createLocalApprovalRepository } from "./approval-repository";
import type { ApprovalStorage } from "./approval-repository";
import { createLocalCatalogRepository } from "./catalog-repository";
import { createLocalDiaryRepository } from "./diary-repository";
import { createLocalStorageGamesRepository } from "./games-repository";
import { createLocalPairingRepository } from "./pairing-repository";
import { createLocalProfileRepository } from "./profile-repository";
import { createLocalThemeRepository } from "./theme-repository";
import "@fontsource/nunito/500.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "./styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing root element.");
}

const browserStorage: ApprovalStorage = {
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
};
const repository = createLocalApprovalRepository(browserStorage);
const profileRepository = createLocalProfileRepository(browserStorage);
const catalogRepository = createLocalCatalogRepository(browserStorage);
const themeRepository = createLocalThemeRepository(browserStorage);
const gamesRepository = createLocalStorageGamesRepository(
  browserStorage,
  profileRepository.listProfiles().map((p) => p.id),
);
const pairingRepository = createLocalPairingRepository(browserStorage);
const diaryRepository = createLocalDiaryRepository(browserStorage);

createRoot(rootElement).render(
  <StrictMode>
    <App
      repository={repository}
      profileRepository={profileRepository}
      catalogRepository={catalogRepository}
      themeRepository={themeRepository}
      gamesRepository={gamesRepository}
      pairingRepository={pairingRepository}
      diaryRepository={diaryRepository}
      initialAdultSection="home"
      initialView="landing"
    />
  </StrictMode>,
);
