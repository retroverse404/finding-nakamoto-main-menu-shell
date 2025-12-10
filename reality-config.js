export const REALITIES = [
  {
    id: "worlds",
    name: "World Bridge",
    route: "/worlds",
    description: "Playable worlds and prototypes ready to explore.",
    background: {
      type: "video",
      src: "media/background-loop.webm",
      poster: "media/noise.png",
      placeholder: "linear-gradient(120deg, #05060c, #090218)",
      accent: "#e2d3ff"
    },
    panel: {
      hxGet: "/worlds",
      target: "#reality-panel"
    }
  },
  {
    id: "tokens",
    name: "Token Forge",
    route: "/tokens",
    description: "Mint SIP-009 assets and see supply data.",
    background: {
      type: "video",
      src: "media/background-loop.webm",
      poster: "media/noise.png",
      placeholder: "linear-gradient(120deg, #060306, #100a11)",
      accent: "#ffd4c6"
    },
    panel: {
      hxGet: "/tokens",
      target: "#reality-panel"
    }
  },
  {
    id: "agents",
    name: "Agent Grid",
    route: "/agents",
    description: "Assign AI guides and co-pilots to each run.",
    background: {
      type: "video",
      src: "media/background-loop.webm",
      poster: "media/noise.png",
      placeholder: "linear-gradient(120deg, #050505, #061214)",
      accent: "#b3f0ff"
    },
    panel: {
      hxGet: "/agents",
      target: "#reality-panel"
    }
  },
  {
    id: "dashboard",
    name: "Creator Dashboard",
    route: "/dashboard",
    description: "System dashboard where creators deploy and supervise new realities.",
    background: {
      type: "video",
      src: "media/background-loop.webm",
      poster: "media/noise.png",
      placeholder: "linear-gradient(120deg, #040404, #0f0f0f)",
      accent: "#c9ffe0"
    },
    panel: {
      hxGet: "/dashboard",
      target: "#reality-panel"
    }
  }
];

export const DEFAULT_REALITY_ID = "worlds";
