import { useEffect, useState } from "react";
import "./index.css";
import HeaderBar from "./components/HeaderBar";
import Hero from "./components/Hero";
import TerminalBox from "./components/TerminalBox";
import StatusRow from "./components/StatusRow";
import ServicesGrid from "./components/ServicesGrid";
import CtaRow from "./components/CtaRow";
import Footer from "./components/Footer";

export default function App() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime("SYS::" + now.toTimeString().split(" ")[0]);
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: "[WB]",
      title: "Web Systems",
      desc: "Full-stack architecture. Scalable. Fast. Built for the grid.",
    },
    {
      icon: "[AI]",
      title: "AI Modules",
      desc: "Intelligent pipelines. Machine cognition. Deployed at scale.",
    },
    {
      icon: "[SC]",
      title: "Security",
      desc: "Hardened protocols. Zero-trust networks. Always watching.",
    },
    {
      icon: "[DB]",
      title: "Data Core",
      desc: "High-throughput storage. Real-time sync. No packet left behind.",
    },
  ];

  return (
    <div className="crt-wrap">
      <div className="scanlines" />
      <div className="grid-bg" />

      <div className="content">
        <HeaderBar time={time} />
        <Hero />
        <TerminalBox />
        <StatusRow />
        <ServicesGrid services={services} />
        <CtaRow />
        <Footer />
      </div>
    </div>
  );
}
