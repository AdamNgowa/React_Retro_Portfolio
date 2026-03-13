import React from "react";

export default function ServicesGrid({ services }) {
  return (
    <div className="services-grid">
      {services.map((s) => (
        <div key={s.title} className="service-card">
          <div className="service-icon">{s.icon}</div>
          <div className="service-title">{s.title}</div>
          <div className="service-desc">{s.desc}</div>
        </div>
      ))}
    </div>
  );
}
