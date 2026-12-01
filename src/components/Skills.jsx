import React, { useEffect, useState } from "react";
import { List, Network } from "lucide-react";
import { SKILLS_LIST, SKILLS_MAP_DATA } from "../data/portfolioData";

export default function Skills() {
  const [viewMode, setViewMode] = useState("list");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [activeNode, setActiveNode] = useState(null);
  const [isMobileMap, setIsMobileMap] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 820 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileMap(window.innerWidth <= 820);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const defaultInspector = {
    badge: "ARCHITECTURE MAP",
    title: "Java Backend Core",
    desc: "Select or hover any skill node to explore how technologies connect across Jewellery ERP and fintech engineering."
  };

  const activeCategoryGroup =
    categoryFilter === "all"
      ? null
      : SKILLS_MAP_DATA.find((group) => group.id === categoryFilter);

  const inspector = activeNode
    ? activeNode
    : activeCategoryGroup
    ? {
        badge: "DOMAIN",
        title: activeCategoryGroup.label,
        desc: activeCategoryGroup.note
      }
    : defaultInspector;

  const isNodeHighlighted = (nodeId, categoryId) => {
    if (activeNode) {
      return (
        nodeId === activeNode.id ||
        (categoryId === activeNode.category && activeNode.id !== "core") ||
        nodeId === "core"
      );
    }
    if (categoryFilter !== "all") {
      return categoryId === categoryFilter || nodeId === "core";
    }
    return false;
  };

  const isNodeDimmed = (nodeId, categoryId) => {
    if (activeNode) {
      if (activeNode.id === "core") return false;
      return nodeId !== activeNode.id && categoryId !== activeNode.category && nodeId !== "core";
    }
    if (categoryFilter !== "all") {
      return categoryId !== categoryFilter && nodeId !== "core";
    }
    return false;
  };

  const isEdgeHighlighted = (edgeCat, edgeSkill, edgeType) => {
    if (activeNode) {
      if (activeNode.id === "core") return edgeType === "core-hub";
      if (activeNode.id === `hub-${edgeCat}`) return true;
      return edgeSkill === activeNode.id;
    }
    if (categoryFilter !== "all") {
      return edgeCat === categoryFilter;
    }
    return false;
  };

  const isEdgeDimmed = (edgeCat, edgeSkill, edgeType) => {
    if (!activeNode && categoryFilter === "all") return false;
    return !isEdgeHighlighted(edgeCat, edgeSkill, edgeType);
  };

  return (
    <section id="skills" className="section-padding section">
      <div className="section-container">
        <div className="skills-header-row">
          <div className="section-heading">
            <p className="eyebrow">04 · TECHNICAL TOOLKIT</p>
            <h2>
              Technologies I <span className="gradient-text">work with.</span>
            </h2>
            <p className="section-description">
              Tools and technologies I have worked with through production engineering and
              full-stack development projects.
            </p>
          </div>

          <div className="view-switcher" role="tablist" aria-label="Skills presentation mode">
            <button
              id="tabList"
              type="button"
              role="tab"
              aria-selected={viewMode === "list"}
              aria-controls="skillsListView"
              className={`view-tab ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
            >
              <List size={15} aria-hidden="true" />
              List View
            </button>
            <button
              id="tabMap"
              type="button"
              role="tab"
              aria-selected={viewMode === "map"}
              aria-controls="skillsMapView"
              className={`view-tab ${viewMode === "map" ? "active" : ""}`}
              onClick={() => setViewMode("map")}
            >
              <Network size={15} aria-hidden="true" />
              Interactive Map
            </button>
          </div>
        </div>

        {viewMode === "list" ? (
          <div id="skillsListView" key="list" className="skills-panel active" role="tabpanel" aria-labelledby="tabList">
            <div className="skills-grid">
              {SKILLS_LIST.map((group) => (
                <article className="skill-group" key={group.id}>
                  <span className="skill-icon">{group.index}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div id="skillsMapView" key="map" className="skills-panel active" role="tabpanel" aria-labelledby="tabMap">
            <div className="map-toolbar">
              <div className="map-filters" role="group" aria-label="Filter skill map by category">
                <button
                  type="button"
                  className={`map-filter ${categoryFilter === "all" ? "active" : ""}`}
                  onClick={() => {
                    setCategoryFilter("all");
                    setActiveNode(null);
                  }}
                >
                  All Clusters
                </button>
                {SKILLS_MAP_DATA.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    className={`map-filter ${categoryFilter === group.id ? "active" : ""}`}
                    onClick={() => {
                      setCategoryFilter(group.id);
                      setActiveNode(null);
                    }}
                  >
                    {group.label}
                  </button>
                ))}
              </div>
              <p className="map-hint">Hover or tap any node to inspect connections</p>
            </div>

            <div className="skills-map-canvas">
              {!isMobileMap && (
                <svg className="skills-map-svg" viewBox="0 0 1000 580" preserveAspectRatio="none" aria-hidden="true">
                  {SKILLS_MAP_DATA.map((group) => {
                    const x1 = 500;
                    const y1 = 290;
                    const hx = group.hub.x * 10;
                    const hy = group.hub.y * 5.8;
                    const cx = (x1 + hx) / 2;
                    const cy = (y1 + hy) / 2 - 18;
                    return (
                      <React.Fragment key={group.id}>
                        <path
                          d={`M ${x1} ${y1} Q ${cx} ${cy} ${hx} ${hy}`}
                          className={`map-edge ${
                            isEdgeHighlighted(group.id, null, "core-hub") ? "is-highlighted" : ""
                          } ${isEdgeDimmed(group.id, null, "core-hub") ? "is-dimmed" : ""}`}
                        />
                        {group.skills.map((skill, idx) => {
                          const skillId = `${group.id}-${idx}`;
                          const sx = skill.x * 10;
                          const sy = skill.y * 5.8;
                          const scx = (hx + sx) / 2;
                          const scy = (hy + sy) / 2 - 14;
                          return (
                            <path
                              key={skillId}
                              d={`M ${hx} ${hy} Q ${scx} ${scy} ${sx} ${sy}`}
                              className={`map-edge ${
                                isEdgeHighlighted(group.id, skillId, "hub-skill") ? "is-highlighted" : ""
                              } ${isEdgeDimmed(group.id, skillId, "hub-skill") ? "is-dimmed" : ""}`}
                            />
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                </svg>
              )}

              {!isMobileMap ? (
                <div className="skills-map-nodes">
                  <button
                    type="button"
                    style={{ left: "50%", top: "50%" }}
                    className={`map-node map-node-core ${activeNode?.id === "core" ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveNode({ id: "core", category: "all", ...defaultInspector })}
                    onFocus={() => setActiveNode({ id: "core", category: "all", ...defaultInspector })}
                    onClick={() => setActiveNode({ id: "core", category: "all", ...defaultInspector })}
                  >
                    Java Backend Core
                  </button>

                  {SKILLS_MAP_DATA.map((group) => {
                    const hubId = `hub-${group.id}`;
                    const hubPayload = {
                      id: hubId,
                      category: group.id,
                      badge: "DOMAIN",
                      title: group.label,
                      desc: group.note
                    };

                    return (
                      <React.Fragment key={group.id}>
                        <button
                          type="button"
                          style={{ left: `${group.hub.x}%`, top: `${group.hub.y}%` }}
                          className={`map-node map-node-hub ${
                            activeNode?.id === hubId ? "is-active" : ""
                          } ${isNodeHighlighted(hubId, group.id) ? "is-highlighted" : ""} ${
                            isNodeDimmed(hubId, group.id) ? "is-dimmed" : ""
                          }`}
                          onMouseEnter={() => setActiveNode(hubPayload)}
                          onFocus={() => setActiveNode(hubPayload)}
                          onClick={() => setActiveNode(hubPayload)}
                        >
                          {group.label}
                        </button>

                        {group.skills.map((skill, idx) => {
                          const skillId = `${group.id}-${idx}`;
                          const skillPayload = {
                            id: skillId,
                            category: group.id,
                            badge: group.label.toUpperCase(),
                            title: skill.name,
                            desc: skill.note
                          };
                          return (
                            <button
                              key={skillId}
                              type="button"
                              style={{ left: `${skill.x}%`, top: `${skill.y}%` }}
                              className={`map-node ${
                                activeNode?.id === skillId ? "is-active" : ""
                              } ${isNodeHighlighted(skillId, group.id) ? "is-highlighted" : ""} ${
                                isNodeDimmed(skillId, group.id) ? "is-dimmed" : ""
                              }`}
                              onMouseEnter={() => setActiveNode(skillPayload)}
                              onFocus={() => setActiveNode(skillPayload)}
                              onClick={() => setActiveNode(skillPayload)}
                            >
                              {skill.name}
                            </button>
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : (
                <div className="skills-map-nodes">
                  <button
                    type="button"
                    className={`map-node map-node-core ${activeNode?.id === "core" ? "is-active" : ""}`}
                    onClick={() => setActiveNode({ id: "core", category: "all", ...defaultInspector })}
                  >
                    Java Backend Core
                  </button>

                  {SKILLS_MAP_DATA.filter(
                    (g) => categoryFilter === "all" || g.id === categoryFilter
                  ).map((group) => {
                    const hubId = `hub-${group.id}`;
                    return (
                      <div className="map-mobile-cluster" key={group.id}>
                        <button
                          type="button"
                          className={`map-node map-node-hub ${activeNode?.id === hubId ? "is-active" : ""}`}
                          onClick={() =>
                            setActiveNode({
                              id: hubId,
                              category: group.id,
                              badge: "DOMAIN",
                              title: group.label,
                              desc: group.note
                            })
                          }
                        >
                          {group.label}
                        </button>
                        <div className="map-mobile-cluster-nodes">
                          {group.skills.map((skill, idx) => {
                            const skillId = `${group.id}-${idx}`;
                            return (
                              <button
                                key={skillId}
                                type="button"
                                className={`map-node ${activeNode?.id === skillId ? "is-active" : ""}`}
                                onClick={() =>
                                  setActiveNode({
                                    id: skillId,
                                    category: group.id,
                                    badge: group.label.toUpperCase(),
                                    title: skill.name,
                                    desc: skill.note
                                  })
                                }
                              >
                                {skill.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="skill-inspector" aria-live="polite">
              <span className="inspector-badge">{inspector.badge}</span>
              <strong className="inspector-title">{inspector.title}</strong>
              <p className="inspector-desc">{inspector.desc}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
