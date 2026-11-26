import type { ComponentType, CSSProperties } from "react";
import {
  SiClaude,
  SiCodechef,
  SiCodeforces,
  SiCss,
  SiCursor,
  SiDaisyui,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongoose,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiV0,
  SiBetterauth,
  SiAxios,
  SiHeroui,
  SiOllama,
  SiShadcnui,
  SiStripe,
  SiVercel,
} from "react-icons/si";
import {
  Boxes,
  Braces,
  CreditCard,
  Rocket,
  ShieldCheck,
  Webhook,
  Database,
  FlaskConical,
  Image as ImageIcon,
  KeyRound,
  Layers,
  Network,
  Puzzle,
  Route,
  ScanSearch,
  Sparkles,
  Table,
  Trophy,
  Workflow,
  Zap,
} from "lucide-react";
import { chip } from "@/lib/styles";

type IconComponent = ComponentType<{
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}>;

type TechIconData = {
  icon: IconComponent;
  // Brand colour. Leave empty for brands that are black/white on dark.
  color?: string;
};

const html: TechIconData = { icon: SiHtml5, color: "#E34F26" };
const tailwind: TechIconData = { icon: SiTailwindcss, color: "#38BDF8" };
const betterAuth: TechIconData = { icon: SiBetterauth };

const techIcons: Record<string, TechIconData> = {
  HTML: html,
  CSS: { icon: SiCss, color: "#1572B6" },
  Tailwind: tailwind,
  "Tailwind CSS": tailwind,
  "JavaScript ES6+": { icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  Express: { icon: SiExpress },
  "REST APIs": { icon: Network, color: "#A58BFF" },
  "API Routes": { icon: Route, color: "#A58BFF" },
  JWT: { icon: SiJsonwebtokens, color: "#D63AFF" },
  BetterAuth: betterAuth,
  "Better Auth": betterAuth,
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  Mongoose: { icon: SiMongoose, color: "#C0392B" },
  CRUD: { icon: Database, color: "#47A248" },
  "Schema design": { icon: Table, color: "#47A248" },
  "Aggregation pipeline": { icon: Layers, color: "#5EEAD4" },
  OOP: { icon: Boxes, color: "#FF5FA2" },
  OAuth: { icon: KeyRound, color: "#A58BFF" },
  Middleware: { icon: Workflow, color: "#A58BFF" },
  "Prompt engineering": { icon: Sparkles, color: "#FFD166" },
  "Logic & problem solving": { icon: Puzzle, color: "#FF5FA2" },
  "UAT testing": { icon: FlaskConical, color: "#5EEAD4" },
  "Claude Code": { icon: SiClaude, color: "#D97757" },
  "Cursor AI": { icon: SiCursor },
  V0: { icon: SiV0 },
  Bolt: { icon: Zap, color: "#FBBF24" },
  "ShadCN UI": { icon: SiShadcnui },
  "Hero UI": { icon: SiHeroui },
  Axios: { icon: SiAxios, color: "#7C5CFF" },
  Stripe: { icon: SiStripe, color: "#635BFF" },
  SSLCommerz: { icon: CreditCard, color: "#FF5FA2" },
  RBAC: { icon: ShieldCheck, color: "#FF5FA2" },
  Webhooks: { icon: Webhook, color: "#5EEAD4" },
  Deployment: { icon: Rocket, color: "#FB923C" },
  Vercel: { icon: SiVercel },
  Ollama: { icon: SiOllama },
  "Async / await": { icon: Braces, color: "#FFD166" },
  "Git & GitHub": { icon: SiGit, color: "#F05032" },
  "AI code review": { icon: ScanSearch, color: "#A58BFF" },
  "Competitive programming": { icon: Trophy, color: "#FFD166" },
  CodeChef: { icon: SiCodechef, color: "#DDA15E" },
  Codeforces: { icon: SiCodeforces, color: "#1F8ACB" },
  daisyUI: { icon: SiDaisyui, color: "#1AD1A5" },
  ImgBB: { icon: ImageIcon, color: "#4AB3F4" },
};

type TechIconProps = {
  name: string;
  // Draw in the surrounding text colour instead of the brand colour.
  mono?: boolean;
  className?: string;
};

export function TechIcon({ name, mono = false, className = "size-4" }: TechIconProps) {
  const data = techIcons[name];

  if (!data) {
    return null;
  }

  const Icon = data.icon;

  return (
    <Icon
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={!mono && data.color ? { color: data.color } : undefined}
    />
  );
}

export function TechChip({ name }: { name: string }) {
  return (
    <span className={`${chip} inline-flex items-center gap-2`}>
      <TechIcon name={name} />
      {name}
    </span>
  );
}
