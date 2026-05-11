import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  Box,
  Flex,
  Text,
  Heading,
  Button,
  Input,
  Textarea,
  Select,
  Badge,
  IconButton,
  SimpleGrid,
  Image,
  Drawer,
  DrawerBody,
  DrawerOverlay,
  DrawerContent,
} from "@chakra-ui/react";
import {
  contentStore,
  useContent,
  useContentSlice,
} from "../store/contentStore.js";
import {
  Download,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  ArrowLeft,
  Image as ImageIcon,
  Save,
  Undo2,
  Menu,
  User,
  Palette,
  BarChart3,
  Film,
  Building2,
  Trophy as TrophyIcon,
  Newspaper,
  Megaphone,
  Images,
  AtSign,
} from "lucide-react";

/* ─── Helpers ─── */

function fileToDataUrl(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

function clone(v) {
  return JSON.parse(JSON.stringify(v));
}

/* ─── Shared sub-components ─── */

function FieldLabel({ children }) {
  return (
    <Text
      className="font-condensed"
      fontSize="xs"
      textTransform="uppercase"
      letterSpacing="0.3em"
      color="var(--newsprint)"
      mb={1}
    >
      {children}
    </Text>
  );
}

/* ─── useSectionDraft hook ─── */

function useSectionDraft(key) {
  const current = useContent()[key];
  const [draft, setDraft] = useState(() => clone(current));

  const currentSig = JSON.stringify(current);
  const lastSync = useRef(currentSig);

  useEffect(() => {
    if (currentSig !== lastSync.current) {
      if (JSON.stringify(draft) === lastSync.current) {
        setDraft(clone(current));
      }
      lastSync.current = currentSig;
    }
  }, [currentSig, current, draft]);

  const dirty = useMemo(
    () => JSON.stringify(draft) !== currentSig,
    [draft, currentSig]
  );

  const save = () => {
    contentStore.set((s) => ({ ...s, [key]: clone(draft) }));
    lastSync.current = JSON.stringify(draft);
    toast.success("Cambios guardados", { description: "Sección actualizada." });
  };

  const discard = () => {
    setDraft(clone(current));
    toast.message("Cambios descartados");
  };

  return { draft, setDraft, save, discard, dirty };
}

/* ─── SectionShell ─── */

function SectionShell({ title, description, dirty, onSave, onDiscard, toolbar, children }) {
  return (
    <Box display="flex" flexDir="column" h="100%">
      {/* Sticky header */}
      <Box
        position="sticky"
        top={0}
        zIndex={10}
        borderBottom="1px solid var(--ink-10)"
        bg="var(--paper)"
        px={{ base: 4, md: 8 }}
        py={4}
        sx={{ backdropFilter: "blur(8px)" }}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          align={{ md: "center" }}
          justify={{ md: "space-between" }}
          gap={3}
        >
          <Box minW={0}>
            <Flex align="center" gap={2}>
              <Heading
                className="font-display"
                fontSize={{ base: "2xl", md: "3xl" }}
                fontWeight={900}
                noOfLines={1}
              >
                {title}
              </Heading>
              {dirty && (
                <Badge
                  variant="outline"
                  borderColor="var(--flame-40)"
                  color="var(--flame)"
                  fontSize="xs"
                >
                  Sin guardar
                </Badge>
              )}
            </Flex>
            {description && (
              <Text mt={1} fontSize="sm" color="var(--newsprint)">
                {description}
              </Text>
            )}
          </Box>
          <Flex wrap="wrap" align="center" gap={2} flexShrink={0}>
            {toolbar}
            <Button
              size="sm"
              variant="ghost"
              onClick={onDiscard}
              isDisabled={!dirty}
              leftIcon={<Undo2 size={14} />}
            >
              Descartar
            </Button>
            <Button
              size="sm"
              onClick={onSave}
              isDisabled={!dirty}
              bg="var(--ink)"
              color="var(--paper)"
              _hover={{ bg: "var(--ink-95)" }}
              _disabled={{ opacity: 0.4 }}
              leftIcon={<Save size={14} />}
            >
              Guardar cambios
            </Button>
          </Flex>
        </Flex>
      </Box>
      {/* Body */}
      <Box flex={1} px={{ base: 4, md: 8 }} py={6}>
        {children}
      </Box>
    </Box>
  );
}

/* ─── ImagePicker ─── */

function ImagePicker({ label, value, onChange }) {
  const inputRef = useRef(null);
  return (
    <Box>
      <FieldLabel>{label}</FieldLabel>
      <Flex align="flex-start" gap={3}>
        {value ? (
          <Image
            src={value}
            alt=""
            h={16}
            w={16}
            flexShrink={0}
            borderRadius="sm"
            border="1px solid var(--ink-10)"
            objectFit="cover"
          />
        ) : (
          <Flex
            h={16}
            w={16}
            flexShrink={0}
            align="center"
            justify="center"
            borderRadius="sm"
            border="1px dashed var(--ink-20)"
            color="var(--ink-20)"
          >
            <ImageIcon size={20} />
          </Flex>
        )}
        <Box flex={1}>
          <Input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... o data:image/..."
            mb={2}
            size="sm"
            bg="var(--paper)"
            borderColor="var(--ink-10)"
            _focus={{ borderColor: "var(--ink)", boxShadow: "none" }}
          />
          <Flex gap={2}>
            <Button
              size="xs"
              variant="outline"
              borderColor="var(--ink-20)"
              onClick={() => inputRef.current?.click()}
              leftIcon={<Upload size={12} />}
            >
              Subir archivo
            </Button>
            {value && (
              <Button size="xs" variant="ghost" onClick={() => onChange("")}>
                Limpiar
              </Button>
            )}
          </Flex>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const dataUrl = await fileToDataUrl(f);
              onChange(dataUrl);
              e.target.value = "";
            }}
          />
        </Box>
      </Flex>
    </Box>
  );
}

/* ─── Input styles shorthand ─── */
const inputSx = {
  bg: "var(--paper)",
  borderColor: "var(--ink-10)",
  _focus: { borderColor: "var(--ink)", boxShadow: "none" },
};

/* ────────────────────────────────────
 * Section panels
 * ──────────────────────────────────── */

function PlayerSection() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("player");
  const set = (k, v) => setDraft({ ...draft, [k]: v });

  const field = (label, key, type = "text") => (
    <Box key={key}>
      <FieldLabel>{label}</FieldLabel>
      <Input
        type={type}
        value={draft[key]}
        onChange={(e) =>
          set(key, type === "number" ? Number(e.target.value) : e.target.value)
        }
        {...inputSx}
      />
    </Box>
  );

  return (
    <SectionShell
      title="Datos del jugador"
      description="Ficha personal, posición, club y bio editorial."
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
    >
      <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing={5}>
        {field("Nombre", "firstName")}
        {field("Apellido", "lastName")}
        {field("Nombre completo", "fullName")}
        {field("Nombre corto (display)", "shortName")}
        {field("Dorsal", "number", "number")}
        {field("Posición", "position")}
        {field("Posición corta", "positionShort")}
        {field("Club actual", "currentClub")}
        {field("Liga", "league")}
        {field("Nacionalidad", "nationality")}
        {field("Fecha de nacimiento", "birthDate")}
        {field("Lugar de nacimiento", "birthPlace")}
        {field("Altura (cm)", "height", "number")}
        {field("Peso (kg)", "weight", "number")}
        {field("Pie hábil", "preferredFoot")}
        {field("Valor de mercado", "marketValue")}
        <Box gridColumn={{ md: "span 2", xl: "span 3" }}>
          <FieldLabel>Tagline</FieldLabel>
          <Input
            value={draft.tagline}
            onChange={(e) => set("tagline", e.target.value)}
            {...inputSx}
          />
        </Box>
        <Box gridColumn={{ md: "span 2", xl: "span 3" }}>
          <FieldLabel>Bio</FieldLabel>
          <Textarea
            rows={6}
            value={draft.bio}
            onChange={(e) => set("bio", e.target.value)}
            {...inputSx}
            resize="vertical"
          />
        </Box>
      </SimpleGrid>
    </SectionShell>
  );
}

function ThemeSection() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("theme");
  const set = (k, v) => setDraft({ ...draft, [k]: v });

  const tokens = [
    { key: "paper",     label: "Paper",       hint: "Fondo principal claro" },
    { key: "bone",      label: "Bone",        hint: "Tono claro alterno" },
    { key: "ink",       label: "Ink",         hint: "Texto / fondo oscuro" },
    { key: "club",      label: "Club",        hint: "Azul Cruz Azul" },
    { key: "clubDeep",  label: "Club Deep",   hint: "Variante oscura" },
    { key: "flame",     label: "Flame",       hint: "Acento rojo" },
    { key: "newsprint", label: "Newsprint",   hint: "Texto secundario" },
  ];

  return (
    <SectionShell
      title="Paleta & theme"
      description="Tokens de color en oklch. La preview se ve en vivo al editar, se aplican al sitio al guardar."
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
    >
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} spacing={4}>
        {tokens.map((t) => (
          <Flex
            key={t.key}
            align="center"
            gap={4}
            borderRadius="md"
            border="1px solid var(--ink-10)"
            bg="var(--paper)"
            p={4}
          >
            <Box
              h={16}
              w={16}
              flexShrink={0}
              borderRadius="sm"
              border="1px solid var(--ink-10)"
              style={{ background: draft[t.key] }}
            />
            <Box flex={1} minW={0}>
              <Flex justify="space-between" align="baseline" gap={2} mb={2}>
                <FieldLabel>{t.label}</FieldLabel>
                <Text fontSize="10px" color="var(--newsprint)">{t.hint}</Text>
              </Flex>
              <Input
                value={draft[t.key]}
                onChange={(e) => set(t.key, e.target.value)}
                fontFamily="monospace"
                fontSize="xs"
                {...inputSx}
              />
            </Box>
          </Flex>
        ))}
      </SimpleGrid>
    </SectionShell>
  );
}

function AdminStatsSection() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("stats");
  const setAt = (i, patch) =>
    setDraft(draft.map((x, idx) => (idx === i ? { ...x, ...patch } : x)));
  const remove = (i) => setDraft(draft.filter((_, idx) => idx !== i));
  const add = () => setDraft([...draft, { label: "Nuevo", value: 0, suffix: "" }]);

  return (
    <SectionShell
      title="Estadísticas de temporada"
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
      toolbar={
        <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={add} leftIcon={<Plus size={14} />}>
          Agregar
        </Button>
      }
    >
      <Box display="flex" flexDir="column" gap={3}>
        {draft.map((st, i) => (
          <Flex
            key={i}
            direction={{ base: "column", md: "row" }}
            align={{ md: "flex-end" }}
            gap={3}
            borderRadius="md"
            border="1px solid var(--ink-10)"
            bg="var(--paper)"
            p={4}
          >
            <Box flex={1}>
              <FieldLabel>Etiqueta</FieldLabel>
              <Input value={st.label} onChange={(e) => setAt(i, { label: e.target.value })} {...inputSx} />
            </Box>
            <Box w={{ base: "100%", md: "140px" }}>
              <FieldLabel>Valor</FieldLabel>
              <Input type="number" value={st.value} onChange={(e) => setAt(i, { value: Number(e.target.value) })} {...inputSx} />
            </Box>
            <Box w={{ base: "100%", md: "140px" }}>
              <FieldLabel>Sufijo</FieldLabel>
              <Input value={st.suffix} onChange={(e) => setAt(i, { suffix: e.target.value })} {...inputSx} />
            </Box>
            <IconButton
              variant="ghost"
              icon={<Trash2 size={16} color="var(--flame)" />}
              aria-label="Eliminar"
              onClick={() => remove(i)}
              alignSelf={{ md: "flex-end" }}
            />
          </Flex>
        ))}
        {draft.length === 0 && (
          <Box
            borderRadius="md"
            border="1px dashed var(--ink-15)"
            bg="var(--paper)"
            p={8}
            textAlign="center"
            fontSize="sm"
            color="var(--newsprint)"
          >
            Sin estadísticas. Tocá <strong>Agregar</strong> para crear una.
          </Box>
        )}
      </Box>
    </SectionShell>
  );
}

const VIDEO_CATS = ["Gol", "Asistencia", "Jugada", "Entrevista"];

function VideosSectionTab() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("videos");
  const setAt = (i, patch) =>
    setDraft(draft.map((v, idx) => (idx === i ? { ...v, ...patch } : v)));
  const remove = (i) => setDraft(draft.filter((_, idx) => idx !== i));
  const add = () =>
    setDraft([
      ...draft,
      {
        id: `v${Date.now()}`,
        title: "Nuevo video",
        category: "Jugada",
        duration: "0:30",
        poster: "",
        src: "",
      },
    ]);

  return (
    <SectionShell
      title="Videos"
      description="Highlights, asistencias, jugadas y entrevistas."
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
      toolbar={
        <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={add} leftIcon={<Plus size={14} />}>
          Nuevo video
        </Button>
      }
    >
      <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={5}>
        {draft.map((v, i) => (
          <Box key={v.id} borderRadius="md" border="1px solid var(--ink-10)" bg="var(--paper)" p={5}>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              <Box gridColumn="span 2">
                <FieldLabel>Título</FieldLabel>
                <Input value={v.title} onChange={(e) => setAt(i, { title: e.target.value })} {...inputSx} />
              </Box>
              <Box>
                <FieldLabel>Categoría</FieldLabel>
                <Select
                  value={v.category}
                  onChange={(e) => setAt(i, { category: e.target.value })}
                  {...inputSx}
                >
                  {VIDEO_CATS.map((c) => <option key={c} value={c}>{c}</option>)}
                </Select>
              </Box>
              <Box>
                <FieldLabel>Duración</FieldLabel>
                <Input value={v.duration} onChange={(e) => setAt(i, { duration: e.target.value })} {...inputSx} />
              </Box>
              <Box gridColumn="span 2">
                <FieldLabel>URL del video (mp4)</FieldLabel>
                <Input value={v.src} onChange={(e) => setAt(i, { src: e.target.value })} placeholder="https://.../clip.mp4" {...inputSx} />
              </Box>
              <Box gridColumn="span 2">
                <ImagePicker label="Poster" value={v.poster} onChange={(val) => setAt(i, { poster: val })} />
              </Box>
            </SimpleGrid>
            <Flex justify="flex-end" mt={4}>
              <Button size="sm" variant="ghost" onClick={() => remove(i)} leftIcon={<Trash2 size={14} color="var(--flame)" />}>
                Eliminar
              </Button>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>
    </SectionShell>
  );
}

function ClubsSection() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("clubs");
  const setAt = (i, patch) =>
    setDraft(draft.map((c, idx) => (idx === i ? { ...c, ...patch } : c)));
  const remove = (i) => setDraft(draft.filter((_, idx) => idx !== i));
  const add = () =>
    setDraft([
      ...draft,
      {
        id: `club-${Date.now()}`,
        name: "Nuevo club",
        shortName: "Nuevo",
        country: "—",
        years: "2024 — Presente",
        yearStart: 2024,
        yearEnd: "—",
        matches: 0,
        goals: 0,
        crest: "",
        highlight: "",
      },
    ]);

  return (
    <SectionShell
      title="Trayectoria · Clubes"
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
      toolbar={
        <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={add} leftIcon={<Plus size={14} />}>
          Agregar club
        </Button>
      }
    >
      <Box display="flex" flexDir="column" gap={5}>
        {draft.map((c, i) => (
          <Box key={c.id} borderRadius="md" border="1px solid var(--ink-10)" bg="var(--paper)" p={5}>
            <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing={4}>
              <Box>
                <FieldLabel>Nombre</FieldLabel>
                <Input value={c.name} onChange={(e) => setAt(i, { name: e.target.value })} {...inputSx} />
              </Box>
              <Box>
                <FieldLabel>Nombre corto</FieldLabel>
                <Input value={c.shortName} onChange={(e) => setAt(i, { shortName: e.target.value })} {...inputSx} />
              </Box>
              <Box>
                <FieldLabel>País</FieldLabel>
                <Input value={c.country} onChange={(e) => setAt(i, { country: e.target.value })} {...inputSx} />
              </Box>
              <Box>
                <FieldLabel>Años</FieldLabel>
                <Input value={c.years} onChange={(e) => setAt(i, { years: e.target.value })} {...inputSx} />
              </Box>
              <Box>
                <FieldLabel>Partidos</FieldLabel>
                <Input type="number" value={c.matches} onChange={(e) => setAt(i, { matches: Number(e.target.value) })} {...inputSx} />
              </Box>
              <Box>
                <FieldLabel>Goles</FieldLabel>
                <Input type="number" value={c.goals} onChange={(e) => setAt(i, { goals: Number(e.target.value) })} {...inputSx} />
              </Box>
              <Box gridColumn={{ md: "span 2", xl: "span 3" }}>
                <FieldLabel>Highlight</FieldLabel>
                <Input value={c.highlight} onChange={(e) => setAt(i, { highlight: e.target.value })} {...inputSx} />
              </Box>
              <Box gridColumn={{ md: "span 2", xl: "span 3" }}>
                <ImagePicker label="Escudo" value={c.crest} onChange={(val) => setAt(i, { crest: val })} />
              </Box>
            </SimpleGrid>
            <Flex justify="flex-end" mt={4}>
              <Button size="sm" variant="ghost" onClick={() => remove(i)} leftIcon={<Trash2 size={14} color="var(--flame)" />}>
                Eliminar club
              </Button>
            </Flex>
          </Box>
        ))}
      </Box>
    </SectionShell>
  );
}

function AdminTrophiesSection() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("trophies");
  const setAt = (i, patch) =>
    setDraft(draft.map((t, idx) => (idx === i ? { ...t, ...patch } : t)));
  const remove = (i) => setDraft(draft.filter((_, idx) => idx !== i));
  const add = () =>
    setDraft([
      ...draft,
      { title: "Nuevo trofeo", club: "", year: new Date().getFullYear(), type: "Liga" },
    ]);

  return (
    <SectionShell
      title="Trofeos & logros"
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
      toolbar={
        <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={add} leftIcon={<Plus size={14} />}>
          Agregar
        </Button>
      }
    >
      <Box display="flex" flexDir="column" gap={3}>
        {draft.map((t, i) => (
          <Flex
            key={i}
            direction={{ base: "column", md: "row" }}
            align={{ md: "flex-end" }}
            gap={3}
            borderRadius="md"
            border="1px solid var(--ink-10)"
            bg="var(--paper)"
            p={4}
          >
            <Box flex={2}>
              <FieldLabel>Título</FieldLabel>
              <Input value={t.title} onChange={(e) => setAt(i, { title: e.target.value })} {...inputSx} />
            </Box>
            <Box flex={1.5}>
              <FieldLabel>Club</FieldLabel>
              <Input value={t.club} onChange={(e) => setAt(i, { club: e.target.value })} {...inputSx} />
            </Box>
            <Box w={{ base: "100%", md: "110px" }}>
              <FieldLabel>Año</FieldLabel>
              <Input type="number" value={t.year} onChange={(e) => setAt(i, { year: Number(e.target.value) })} {...inputSx} />
            </Box>
            <Box flex={1}>
              <FieldLabel>Tipo</FieldLabel>
              <Input value={t.type} onChange={(e) => setAt(i, { type: e.target.value })} {...inputSx} />
            </Box>
            <IconButton
              variant="ghost"
              icon={<Trash2 size={16} color="var(--flame)" />}
              aria-label="Eliminar"
              onClick={() => remove(i)}
              alignSelf={{ md: "flex-end" }}
            />
          </Flex>
        ))}
      </Box>
    </SectionShell>
  );
}

function PressSectionTab() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("press");
  const setAt = (i, patch) =>
    setDraft(draft.map((p, idx) => (idx === i ? { ...p, ...patch } : p)));
  const remove = (i) => setDraft(draft.filter((_, idx) => idx !== i));
  const add = () =>
    setDraft([
      ...draft,
      { outlet: "Medio", title: "Nueva nota", date: "", excerpt: "", href: "#" },
    ]);

  return (
    <SectionShell
      title="Prensa"
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
      toolbar={
        <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={add} leftIcon={<Plus size={14} />}>
          Agregar nota
        </Button>
      }
    >
      <Box display="flex" flexDir="column" gap={4}>
        {draft.map((p, i) => (
          <Box key={i} borderRadius="md" border="1px solid var(--ink-10)" bg="var(--paper)" p={5}>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={3}>
              <Box>
                <FieldLabel>Medio</FieldLabel>
                <Input value={p.outlet} onChange={(e) => setAt(i, { outlet: e.target.value })} {...inputSx} />
              </Box>
              <Box gridColumn={{ md: "span 2" }}>
                <FieldLabel>Título</FieldLabel>
                <Input value={p.title} onChange={(e) => setAt(i, { title: e.target.value })} {...inputSx} />
              </Box>
              <Box>
                <FieldLabel>Fecha</FieldLabel>
                <Input value={p.date} onChange={(e) => setAt(i, { date: e.target.value })} {...inputSx} />
              </Box>
              <Box gridColumn={{ md: "span 2" }}>
                <FieldLabel>Link</FieldLabel>
                <Input value={p.href} onChange={(e) => setAt(i, { href: e.target.value })} {...inputSx} />
              </Box>
              <Box gridColumn={{ md: "span 3" }}>
                <FieldLabel>Extracto</FieldLabel>
                <Textarea rows={2} value={p.excerpt} onChange={(e) => setAt(i, { excerpt: e.target.value })} {...inputSx} resize="vertical" />
              </Box>
            </SimpleGrid>
            <Flex justify="flex-end" mt={3}>
              <Button size="sm" variant="ghost" onClick={() => remove(i)} leftIcon={<Trash2 size={14} color="var(--flame)" />}>
                Eliminar
              </Button>
            </Flex>
          </Box>
        ))}
      </Box>
    </SectionShell>
  );
}

function SponsorsSectionTab() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("sponsors");
  const setAt = (i, v) => setDraft(draft.map((x, idx) => (idx === i ? v : x)));
  const remove = (i) => setDraft(draft.filter((_, idx) => idx !== i));
  const add = () => setDraft([...draft, "NUEVO SPONSOR"]);

  return (
    <SectionShell
      title="Sponsors"
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
      toolbar={
        <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={add} leftIcon={<Plus size={14} />}>
          Agregar
        </Button>
      }
    >
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} spacing={3}>
        {draft.map((sp, i) => (
          <Flex key={i} align="center" gap={2} borderRadius="md" border="1px solid var(--ink-10)" bg="var(--paper)" p={2}>
            <Input value={sp} onChange={(e) => setAt(i, e.target.value)} {...inputSx} />
            <IconButton
              variant="ghost"
              icon={<Trash2 size={16} color="var(--flame)" />}
              aria-label="Eliminar"
              onClick={() => remove(i)}
              flexShrink={0}
            />
          </Flex>
        ))}
      </SimpleGrid>
    </SectionShell>
  );
}

function AdminGallerySection() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("gallery");
  const setAt = (i, patch) =>
    setDraft(draft.map((g, idx) => (idx === i ? { ...g, ...patch } : g)));
  const remove = (i) => setDraft(draft.filter((_, idx) => idx !== i));
  const add = () => setDraft([...draft, { src: "", alt: "" }]);

  return (
    <SectionShell
      title="Galería"
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
      toolbar={
        <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={add} leftIcon={<Plus size={14} />}>
          Agregar imagen
        </Button>
      }
    >
      <SimpleGrid columns={{ base: 1, sm: 2, xl: 3 }} spacing={4}>
        {draft.map((g, i) => (
          <Box key={i} borderRadius="md" border="1px solid var(--ink-10)" bg="var(--paper)" p={4}>
            <ImagePicker
              label={`Imagen ${i + 1}`}
              value={g.src}
              onChange={(val) => setAt(i, { src: val })}
            />
            <Box mt={3}>
              <FieldLabel>Texto alt</FieldLabel>
              <Input value={g.alt} onChange={(e) => setAt(i, { alt: e.target.value })} {...inputSx} />
            </Box>
            <Flex justify="flex-end" mt={3}>
              <Button size="sm" variant="ghost" onClick={() => remove(i)} leftIcon={<Trash2 size={14} color="var(--flame)" />}>
                Eliminar
              </Button>
            </Flex>
          </Box>
        ))}
      </SimpleGrid>
    </SectionShell>
  );
}

function SocialSection() {
  const { draft, setDraft, save, discard, dirty } = useSectionDraft("social");
  const set = (k, v) => setDraft({ ...draft, [k]: v });

  return (
    <SectionShell
      title="Redes sociales"
      dirty={dirty}
      onSave={save}
      onDiscard={discard}
    >
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5} maxW="3xl">
        <Box>
          <FieldLabel>Instagram</FieldLabel>
          <Input value={draft.instagram} onChange={(e) => set("instagram", e.target.value)} {...inputSx} />
        </Box>
        <Box>
          <FieldLabel>Twitter / X</FieldLabel>
          <Input value={draft.twitter} onChange={(e) => set("twitter", e.target.value)} {...inputSx} />
        </Box>
        <Box>
          <FieldLabel>TikTok</FieldLabel>
          <Input value={draft.tiktok} onChange={(e) => set("tiktok", e.target.value)} {...inputSx} />
        </Box>
        <Box>
          <FieldLabel>Hashtag</FieldLabel>
          <Input value={draft.hashtag} onChange={(e) => set("hashtag", e.target.value)} {...inputSx} />
        </Box>
        <Box>
          <FieldLabel>Seguidores</FieldLabel>
          <Input type="number" value={draft.followers} onChange={(e) => set("followers", Number(e.target.value))} {...inputSx} />
        </Box>
      </SimpleGrid>
    </SectionShell>
  );
}

/* ─── Navigation ─── */

const NAV = [
  { id: "player",   label: "Jugador",       Icon: User,        group: "Contenido" },
  { id: "stats",    label: "Stats",          Icon: BarChart3,   group: "Contenido" },
  { id: "clubs",    label: "Clubes",         Icon: Building2,   group: "Contenido" },
  { id: "trophies", label: "Trofeos",        Icon: TrophyIcon,  group: "Contenido" },
  { id: "videos",   label: "Videos",         Icon: Film,        group: "Contenido" },
  { id: "gallery",  label: "Galería",        Icon: Images,      group: "Contenido" },
  { id: "press",    label: "Prensa",         Icon: Newspaper,   group: "Contenido" },
  { id: "sponsors", label: "Sponsors",       Icon: Megaphone,   group: "Contenido" },
  { id: "social",   label: "Redes",          Icon: AtSign,      group: "Configuración" },
  { id: "theme",    label: "Paleta & theme", Icon: Palette,     group: "Apariencia" },
];

function SidebarNav({ active, onSelect }) {
  const groups = {};
  for (const item of NAV) {
    groups[item.group] = groups[item.group] ?? [];
    groups[item.group].push(item);
  }

  return (
    <Box display="flex" flexDir="column" gap={6} overflowY="auto" px={4} py={6} h="100%">
      <Box>
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            fontFamily: "var(--font-condensed)",
            fontSize: "0.6875rem",
            textTransform: "uppercase",
            letterSpacing: "0.3em",
            color: "var(--ink-70)",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--flame)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink-70)")}
        >
          <ArrowLeft size={14} /> Volver al sitio
        </Link>
        <Heading className="font-display" fontSize="2xl" fontWeight={900} lineHeight={1} mt={3}>
          Panel · Piovi
        </Heading>
        <Text
          className="font-condensed"
          fontSize="11px"
          textTransform="uppercase"
          letterSpacing="0.3em"
          color="var(--newsprint)"
          mt={1}
        >
          Editor de contenido
        </Text>
      </Box>

      {Object.entries(groups).map(([group, items]) => (
        <Box key={group}>
          <Text
            className="font-condensed"
            fontSize="10px"
            textTransform="uppercase"
            letterSpacing="0.3em"
            color="var(--newsprint)"
            px={2}
            mb={2}
          >
            {group}
          </Text>
          <Box as="ul" listStyleType="none" display="flex" flexDir="column" gap={1}>
            {items.map(({ id, label, Icon }) => {
              const isActive = active === id;
              return (
                <Box as="li" key={id}>
                  <Box
                    as="button"
                    type="button"
                    onClick={() => onSelect(id)}
                    display="flex"
                    alignItems="center"
                    gap={3}
                    w="100%"
                    borderRadius="md"
                    px={3}
                    py={2}
                    fontSize="sm"
                    textAlign="left"
                    bg={isActive ? "var(--ink)" : "transparent"}
                    color={isActive ? "var(--paper)" : "var(--ink-70)"}
                    cursor="pointer"
                    border="none"
                    _hover={!isActive ? { bg: "var(--bone)", color: "var(--ink)" } : {}}
                    transition="all 0.15s"
                  >
                    <Icon size={16} style={{ flexShrink: 0 }} />
                    <Text as="span" noOfLines={1}>{label}</Text>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

/* ─── AdminPage ─── */

export default function AdminPage() {
  const state = useContent();
  const [active, setActive] = useState("player");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [importing, setImporting] = useState(false);
  const fileInput = useRef(null);

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `piovi-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exportado");
  }

  async function onImportFile(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setImporting(true);
    try {
      const text = await f.text();
      const parsed = JSON.parse(text);
      contentStore.replaceAll(parsed);
      toast.success("Importado");
    } catch {
      toast.error("No se pudo leer el JSON");
    } finally {
      setImporting(false);
      e.target.value = "";
    }
  }

  function resetAll() {
    if (!confirm("¿Restaurar todo a los valores por defecto?")) return;
    contentStore.reset();
    toast.success("Restaurado");
  }

  const handleSelect = (id) => {
    setActive(id);
    setMobileOpen(false);
  };

  const activeLabel = NAV.find((n) => n.id === active)?.label ?? "";

  const utilButtons = (
    <>
      <Button size="sm" variant="outline" borderColor="var(--ink-20)" onClick={exportJson} leftIcon={<Download size={14} />}>
        Exportar JSON
      </Button>
      <Button
        size="sm"
        variant="outline"
        borderColor="var(--ink-20)"
        onClick={() => fileInput.current?.click()}
        isLoading={importing}
        leftIcon={<Upload size={14} />}
      >
        Importar JSON
      </Button>
      <Button size="sm" variant="ghost" onClick={resetAll} leftIcon={<RotateCcw size={14} />}>
        Reset
      </Button>
      <input ref={fileInput} type="file" accept="application/json" style={{ display: "none" }} onChange={onImportFile} />
    </>
  );

  return (
    <Flex minH="100vh" w="100%" bg="var(--bone)" color="var(--ink)">
      {/* Desktop sidebar */}
      <Box
        as="aside"
        display={{ base: "none", md: "block" }}
        position="sticky"
        top={0}
        h="100vh"
        w="64"
        flexShrink={0}
        borderRight="1px solid var(--ink-10)"
        bg="var(--paper)"
      >
        <SidebarNav active={active} onSelect={handleSelect} />
      </Box>

      {/* Main column */}
      <Flex direction="column" flex={1} minW={0}>
        {/* Mobile top bar */}
        <Flex
          display={{ base: "flex", md: "none" }}
          position="sticky"
          top={0}
          zIndex={30}
          align="center"
          justify="space-between"
          gap={2}
          borderBottom="1px solid var(--ink-10)"
          bg="var(--paper)"
          px={4}
          py={3}
          sx={{ backdropFilter: "blur(8px)" }}
        >
          <IconButton
            variant="ghost"
            icon={<Menu size={20} />}
            aria-label="Abrir menú"
            onClick={() => setMobileOpen(true)}
          />
          <Text className="font-display" fontSize="lg" fontWeight={900} noOfLines={1}>
            {activeLabel}
          </Text>
          <Box w={9} />
        </Flex>

        {/* Desktop utility bar */}
        <Flex
          display={{ base: "none", md: "flex" }}
          align="center"
          justify="flex-end"
          gap={2}
          borderBottom="1px solid var(--ink-10)"
          bg="var(--paper)"
          px={8}
          py={3}
          sx={{ backdropFilter: "blur(8px)" }}
        >
          {utilButtons}
        </Flex>

        {/* Section content */}
        <Box as="main" flex={1}>
          {active === "player"   && <PlayerSection />}
          {active === "theme"    && <ThemeSection />}
          {active === "stats"    && <AdminStatsSection />}
          {active === "videos"   && <VideosSectionTab />}
          {active === "clubs"    && <ClubsSection />}
          {active === "trophies" && <AdminTrophiesSection />}
          {active === "press"    && <PressSectionTab />}
          {active === "sponsors" && <SponsorsSectionTab />}
          {active === "gallery"  && <AdminGallerySection />}
          {active === "social"   && <SocialSection />}
        </Box>

        {/* Mobile utility footer */}
        <Flex
          display={{ base: "flex", md: "none" }}
          align="center"
          justify="center"
          gap={2}
          borderTop="1px solid var(--ink-10)"
          bg="var(--paper)"
          px={4}
          py={3}
        >
          {utilButtons}
        </Flex>
      </Flex>

      {/* Mobile sidebar drawer */}
      <Drawer isOpen={mobileOpen} onClose={() => setMobileOpen(false)} placement="left">
        <DrawerOverlay />
        <DrawerContent bg="var(--paper)" maxW="18rem" p={0}>
          <DrawerBody p={0}>
            <SidebarNav active={active} onSelect={handleSelect} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Flex>
  );
}
