import { define_subject } from "@opus-perpetuus/imperium-core-kit";
import pkg from "../package.json" with { type: "json" };
import { physical_device_module } from "./modules/physical-device/physical-device.routes.ts";
import { seed_demo } from "./seed.ts";
import { CORONIUM_LOGO_ICON } from "./logo/coronium-logo.ts";

export const SUBJECT = define_subject({
  id: "SUBJECT-dispositivos-fisicos",
  name: "Dispositivos físicos",
  icon: CORONIUM_LOGO_ICON,
  version: pkg.version,
  image: `ghcr.io/opus-perpetuus/subject-dispositivos-fisicos:${pkg.version}`,
  compat: { nox: ">=13.83.0", kit: "^13.0.0" },
  requires: { core: "13.83.0", front: "13.83.0" },
  schema_version: 1,
  menu_root: {
    id: "dispositivos-fisicos.root",
    label: "Dispositivos físicos",
    order: 0,
  },
  modules: [physical_device_module],
  seed: seed_demo,
});

export const KIRLET = SUBJECT;
