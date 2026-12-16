import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUp,
  Sparkles,
  ArrowRight,
  Search,
  BriefcaseBusiness,
  Briefcase,
  UserRound,
  Code2,
  Award,
  Target,
  Telescope,
  Mail,
  FileText,
} from "lucide-react";

const destinations = [
  {
    label: "Home",
    path: "/",
    terms: "home start landing",
    Icon: Search,
    hint: "Back to the homepage",
  },
  {
    label: "About Me",
    path: "/about",
    terms: "about me mayur profile introduction background",
    Icon: UserRound,
    hint: "My background and story",
  },
  {
    label: "Experience",
    path: "/experience",
    terms:
      "experience work history employment career roles responsibilities company",
    Icon: Briefcase,
    hint: "Professional experience and contributions",
  },
  {
    label: "Skills & Tech",
    path: "/skills",
    terms:
      "skills technology technologies tech stack mern frontend backend react node mongodb",
    Icon: Code2,
    hint: "Explore my technical skills",
  },
  {
    label: "Selected Work",
    path: "/projects",
    terms:
      "projects project work portfolio github applications pocketwise expense tracker job finder",
    Icon: BriefcaseBusiness,
    hint: "Browse projects and builds",
  },
  {
    label: "Certifications",
    path: "/certifications",
    terms: "certification certifications certificate certificates credentials",
    Icon: Award,
    hint: "Certificates and credentials",
  },
  {
    label: "Focus Area",
    path: "/focus-areas",
    terms: "focus areas focus area interests development devops cloud",
    Icon: Target,
    hint: "Areas I focus on",
  },
  {
    label: "Explore Technologies",
    path: "/exploring-technologies",
    terms:
      "exploring technologies explore technology learning docker kubernetes terraform jenkins aws linux",
    Icon: Telescope,
    hint: "Tools and technologies I'm exploring",
  },
  {
    label: "Contact",
    path: "/contact",
    terms: "contact email hire reach connect message resume cv",
    Icon: Mail,
    hint: "Get in touch",
  },
];

const quickPrompts = [
  "Show me my projects",
  "What are my skills?",
  "Tell me about Mayur",
  "Show certifications",
  "What technologies am I exploring?",
  "How can I contact you?",
];

export function matchPortfolioQuery(value) {
  const q = value.toLowerCase().trim();
  if (/pocketwise|expense|finance/.test(q)) return "/projects/pocketwise";
  if (/job finder|job search/.test(q)) return "/projects";
  if (/certification|certificate|credential/.test(q)) return "/certifications";
  if (/focus area|what.*focus|interests/.test(q)) return "/focus-areas";
  if (/explor|learning tech|docker|kubernetes|terraform|jenkins/.test(q))
    return "/exploring-technologies";
  if (
    /skill|technology|technologies|tech stack|mern|devops|aws|linux|react|node|mongodb/.test(
      q,
    )
  )
    return "/skills";
  if (/about|who|mayur|introduction|profile|background/.test(q))
    return "/about";
  if (/contact|hire|email|reach|resume|cv/.test(q)) return "/contact";
  if (/experience|work history|employment|career/.test(q)) return "/experience";
  if (/timeline|journey/.test(q)) return "/about";
  if (/project|work|github|built|application/.test(q)) return "/projects";
  return "/exploring-technologies";
}

export default function SearchCommand({ compact = false }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return destinations.slice(0, 5);
    const words = q.split(/\s+/).filter(Boolean);
    return destinations
      .map((item) => {
        const haystack = `${item.label} ${item.terms}`.toLowerCase();
        const score = words.reduce(
          (total, word) => total + (haystack.includes(word) ? 1 : 0),
          0,
        );
        return { ...item, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }, [query]);

  const submit = (value = query) => {
    const clean = value.trim();
    if (!clean) return;
    navigate(matchPortfolioQuery(clean), { state: { query: clean } });
    setQuery("");
    setFocused(false);
  };

  return (
    <div
      className={`search-module ${compact ? "search-compact" : "home-search-module"}`}
    >
      <form
        className="prompt-input"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <Sparkles size={18} className="prompt-spark" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search projects, skills, technologies, or about me…"
          aria-label="Search portfolio"
          aria-autocomplete="list"
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
        <button type="submit" aria-label="Search">
          <ArrowUp size={19} />
        </button>
      </form>
      {focused && (
        <div
          className="prompt-dropdown"
          role="listbox"
          aria-label="Portfolio search suggestions"
        >
          {matches.length ? (
            matches.map((item) => (
              <button
                type="button"
                key={item.path}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  navigate(item.path, { state: { query } });
                  setQuery("");
                  setFocused(false);
                }}
              >
                <item.Icon size={15} />
                <span className="search-result-copy">
                  <strong>{item.label}</strong>
                  <small>{item.hint}</small>
                </span>
                <ArrowRight size={13} />
              </button>
            ))
          ) : (
            <div className="search-no-results">
              No exact match. Press Enter to explore related technologies.
            </div>
          )}
          {!query && (
            <div className="search-dropdown-caption">QUICK SEARCH</div>
          )}
        </div>
      )}
      {!compact && (
        <div className="search-quick-prompts">
          {quickPrompts.slice(0, 3).map((prompt) => (
            <button type="button" key={prompt} onClick={() => submit(prompt)}>
              {prompt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function SuggestedPrompts({ onPick }) {
  return (
    <div className="suggested-row">
      <span>Suggested:</span>
      {quickPrompts.slice(0, 3).map((prompt) => (
        <button key={prompt} onClick={() => onPick(prompt)}>
          {prompt}
        </button>
      ))}
    </div>
  );
}
