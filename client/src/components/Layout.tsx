/**
 * CUPERTINO TERMINAL DESIGN
 * Main layout wrapper with macOS menu bar, dock, and themed background
 * Dark mode: space background image with subtle overlay
 * Light mode: soft gradient background (no image dependency)
 */
import { MenuBar } from "./MenuBar";
import { Dock } from "./Dock";
import { useTheme } from "@/contexts/ThemeContext";

interface LayoutProps {
  children: React.ReactNode;
}

const HERO_BG_DARK = "https://private-us-east-1.manuscdn.com/sessionFile/eOMmS5YZBhucCxLU5YDBmm/sandbox/M0gZkv2DHvtSq8qnZypTkS-img-1_1772062090000_na1fn_aGVyby1iZy1kYXJr.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvZU9NbVM1WVpCaHVjQ3hMVTVZREJtbS9zYW5kYm94L00wZ1prdjJESHZ0U3E4cW5aeXBUa1MtaW1nLTFfMTc3MjA2MjA5MDAwMF9uYTFmbl9hR1Z5YnkxaVp5MWtZWEpyLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=Z3yowx~cf5Cw5-2T-24dNhUJpFkKRvWSRkHOda-OnbSCYvkyadUukf0qHSUAlWA80riyKljtJYvW1i025Gg-7zLNQ4nYocjEdJOvnuLRvb0YQDmbDmyQ2-rnZmr~iDkwAneUEgrbFJ4rGXOy6S4uNGV3rJThOaF2-bPAKKagdg1OViklUgUIntG1FuiFGFBe5Q7Nmm8pJ0osHwl5HawVHLgUxxKr9ALB1iEMR8U8Ojb9E20NMgAXuSrkGPHOLHSNgZWOidPjX7kRb79bjYWJUAgioOeoyjVOa4XiAUMn0Cyd7Jfx7zvOULKV4VJE-4uyB-rrOjDmGkruHQVUE7Ze1A__";

export function Layout({ children }: LayoutProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="min-h-screen relative">
      {/* Dark mode: background image */}
      {isDark && (
        <div
          className="fixed inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_BG_DARK})` }}
        />
      )}

      {/* Dark mode overlay */}
      {isDark && (
        <div
          className="fixed inset-0"
          style={{
            background: "radial-gradient(ellipse at 50% 0%, rgba(10,12,25,0.3) 0%, rgba(10,12,25,0.65) 100%)",
          }}
        />
      )}

      {/* Light mode: soft gradient background */}
      {!isDark && (
        <div
          className="fixed inset-0"
          style={{
            background: "linear-gradient(135deg, #f5f5fa 0%, #e8e8f4 25%, #dde0f2 50%, #e8e8f4 75%, #f5f5fa 100%)",
          }}
        />
      )}

      {/* Light mode: subtle mesh overlay for depth */}
      {!isDark && (
        <div
          className="fixed inset-0"
          style={{
            background: "radial-gradient(ellipse at 30% 20%, rgba(180,190,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(160,180,255,0.12) 0%, transparent 50%)",
          }}
        />
      )}

      {/* Menu Bar */}
      <MenuBar />

      {/* Main Content */}
      <main className="relative z-10 pt-12 pb-28">
        {children}
      </main>

      {/* Dock */}
      <Dock />
    </div>
  );
}
