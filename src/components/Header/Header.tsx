"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";
import { useAuth } from "../../hooks/useAuth";
import { useRouter } from "next/navigation";

function UserMenu({ user }: { user: ReturnType<typeof useAuth>["user"] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const profileHref =
    user?.role === "company"
      ? "/company-info"
      : user?.role === "admin"
      ? "/admin"
      : "/user-profile-info";

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include", // send cookies
        headers: { "cache-control": "no-store" },
      });
    } finally {
      // Clear any client-only caches you keep
      localStorage.removeItem("userData");
      localStorage.removeItem("userId");
      localStorage.removeItem("companyId");
      localStorage.removeItem("admin");

      // Hard refresh + redirect to login
      router.refresh();
      router.push("/login");
    }
  };

  const avatarLetter = (
    (user?.name || user?.email || "?")[0] || "?"
  ).toUpperCase();

  return (
    <div className={styles.userMenu} ref={ref}>
      <button
        className={styles.avatarBtn}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className={styles.avatar}>{avatarLetter}</span>
      </button>

      {open && (
        <div className={styles.menu} role="menu">
          {user ? (
            <>
              <Link
                href={profileHref}
                className={styles.menuItem}
                role="menuitem"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className={styles.menuItem}
                role="menuitem"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.menuItem} role="menuitem">
                Login
              </Link>
              <Link
                href="/register"
                className={styles.menuItem}
                role="menuitem"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const Header: React.FC = () => {
  const { user, loading } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles["logo-container"]}>
        <Link href="/Home">
          <Image
            src="/picture-source/logo.png"
            alt="TravelNest Logo"
            width={50}
            height={50}
            id="logo"
          />
        </Link>
        <h1>
          TravelNest
          <br />
          Domestic Travel
        </h1>
      </div>

      <nav>
        <div className={styles["header-right"]}>
          <ul>
            <li>
              <Link href="/Home">Home</Link>
            </li>
            <li>
              <Link href="/trips">Trips</Link>
            </li>
            <li>
              <Link href="/destinations">Destinations</Link>
            </li>
            <li>
              <Link href="/companies">Companies</Link>
            </li>
            <li>
              <Link href="/suggestion">Plan your trip</Link>
            </li>
          </ul>
          {!loading && <UserMenu user={user} />}
        </div>
      </nav>
    </header>
  );
};

export default Header;
