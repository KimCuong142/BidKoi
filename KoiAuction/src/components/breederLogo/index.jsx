import React from "react";
import styles from "./index.module.scss";

const FALLBACK_LOGO = "/breeder_logo/Sakai%20Koi%20Farm%20Logo.svg";

const logoMap = {
  NND: "/breeder_logo/NND.jpeg",
  Marushin: "/breeder_logo/Marushin.jpeg",
  Sakai: "/breeder_logo/Sakai%20Koi%20Farm%20Logo.svg",
  Isa: "/breeder_logo/Isa.jpeg",
  Maruhiro: "/breeder_logo/Maruhiro.png",
  Torazo: "/breeder_logo/Torazo.png",
  Shinoda: "/breeder_logo/Shinoda.jpg",
  Kanno: "/breeder_logo/Kanno.jpeg",
  Dainichi: "/breeder_logo/Dainichi.jpeg",
  Omosako: "/breeder_logo/Omosako.jpeg",
  Izumiya: "/breeder_logo/Izumiya.jpeg",
  Marudo: "/breeder_logo/Marudo.jpeg",
  Marujyu: "/breeder_logo/Marujyu.jpeg",
  Shintaro: "/breeder_logo/Shintaro.jpg",
};

const logos = [
  { name: "NND" },
  { name: "Marushin" },
  { name: "Sakai" },
  { name: "Isa" },
  { name: "Maruhiro" },
  { name: "Torazo" },
  { name: "Shinoda" },
  { name: "Kanno" },
  { name: "Dainichi" },
  { name: "Omosako" },
  { name: "Izumiya" },
  { name: "Marudo" },
  { name: "Marujyu" },
  { name: "Shintaro" },
];

const LogoCard = ({ name }) => {
  const src = logoMap[name] || FALLBACK_LOGO;

  return (
    <div className={styles.logoCard}>
      <img className={styles.logoImg} src={src} alt={name} />
      <span className={styles.logoName}>{name}</span>
    </div>
  );
};

const BreederLogo = () => {
  return (
    <div className={styles.container}>
      <div className={styles.logoGrid}>
        {logos.map((logo, index) => (
          <LogoCard key={index} name={logo.name} />
        ))}
      </div>
    </div>
  );
};

export default BreederLogo;
