// import { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import type { CatalogCategory } from "../services/coreCommerceApi";

// const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

// function getChildren(categories: CatalogCategory[], parentId: string) {
//   return categories.filter((category) => (category.parent_id || "") === parentId);
// }

// function groupNames(category: CatalogCategory): string[] {
//   const names = new Map<string, string>();
//   for (const item of category.items || []) {
//     const group = (item.group_name || "").trim();
//     if (group) names.set(group.toLocaleLowerCase(), group);
//   }
//   return [...names.values()];
// }

// function CategoryBranch({ category, categories, close, visited = [] }: {
//   category: CatalogCategory;
//   categories: CatalogCategory[];
//   close: () => void;
//   visited?: string[];
// }) {
//   if (visited.includes(category.id)) return null;
//   const descendants = getChildren(categories, category.id);
//   const groups = groupNames(category);
//   const nextVisited = [...visited, category.id];
//   return <div className="ec-shop-branch">
//     <Link className="ec-shop-category-name" onClick={close} to={`/categories/${encodeURIComponent(category.slug)}`}>
//       {category.name}
//     </Link>
//     {(descendants.length > 0 || groups.length > 0) && <div className="ec-shop-children">
//       {descendants.map((child) => <CategoryBranch key={child.id} category={child} categories={categories} close={close} visited={nextVisited} />)}
//       {groups.map((group) => <Link key={group} onClick={close} to={`/categories/${encodeURIComponent(category.slug)}?group=${encodeURIComponent(group)}`}>{group}</Link>)}
//     </div>}
//   </div>;
// }

// export function ShopCategoryMenu({ close }: { close: () => void }) {
//   const [categories, setCategories] = useState<CatalogCategory[]>([]);
//   const location = useLocation();
//   const [opened, setOpened] = useState(false);
//   useEffect(() => {
//     const controller = new AbortController();
//     fetch(`${BASE}/react/api/catalog/categories`, { credentials: "include", signal: controller.signal })
//       .then((response) => {
//         if (!response.ok) throw new Error("Category menu is unavailable");
//         return response.json();
//       })
//       .then((result) => setCategories(Array.isArray(result.categories) ? result.categories : []))
//       .catch(() => { /* Show the All Products link as a fallback. */ });
//     return () => controller.abort();
//   }, []);
//   useEffect(() => { setOpened(false); }, [location.pathname, location.search]);
//   const categoryIds = new Set(categories.map((category) => category.id));
//   const roots = categories.filter((category) => !category.parent_id || !categoryIds.has(category.parent_id) || category.parent_id === category.id);
//   function go() { setOpened(false); close(); }
//   return <div className="ec-shop-menu">
//     <button type="button" className="ec-shop-trigger" aria-expanded={opened} aria-controls="ec-shop-contents" onClick={() => setOpened((current) => !current)}>Shop Categories <span aria-hidden="true">▾</span></button>
//     {opened && <div id="ec-shop-contents" className="ec-shop-dropdown" role="navigation" aria-label="Product categories and subcategories">
//       <Link className="ec-shop-all" to="/categories" onClick={go}>All Products</Link>
//       {roots.map((category) => <CategoryBranch category={category} categories={categories} close={go} key={category.id} />)}
//       {!roots.length && <p className="ec-shop-empty">Categories will appear after products are added.</p>}
//     </div>}
//   </div>;
// }

// import { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import type { CatalogCategory } from "../services/coreCommerceApi";

// const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

// function getChildren(
//   categories: CatalogCategory[],
//   parentId: string
// ) {
//   return categories.filter(
//     (category) => (category.parent_id || "") === parentId
//   );
// }

// function groupNames(category: CatalogCategory): string[] {
//   const names = new Map<string, string>();

//   for (const item of category.items || []) {
//     const group = (item.group_name || "").trim();

//     if (group) {
//       names.set(group.toLocaleLowerCase(), group);
//     }
//   }

//   return [...names.values()];
// }

// function CategoryBranch({
//   category,
//   categories,
//   close,
//   visited = [],
// }: {
//   category: CatalogCategory;
//   categories: CatalogCategory[];
//   close: () => void;
//   visited?: string[];
// }) {
//   if (visited.includes(category.id)) return null;

//   const descendants = getChildren(categories, category.id);
//   const groups = groupNames(category);
//   const nextVisited = [...visited, category.id];

//   return (
//     <div className="ec-shop-branch">
//       <Link
//         className="ec-shop-category-name"
//         onClick={close}
//         to={`/categories/${encodeURIComponent(category.slug)}`}
//       >
//         {category.name}
//       </Link>

//       {(descendants.length > 0 || groups.length > 0) && (
//         <div className="ec-shop-children">
//           {descendants.map((child) => (
//             <CategoryBranch
//               key={child.id}
//               category={child}
//               categories={categories}
//               close={close}
//               visited={nextVisited}
//             />
//           ))}

//           {groups.map((group) => (
//             <Link
//               key={group}
//               onClick={close}
//               to={`/categories/${encodeURIComponent(
//                 category.slug
//               )}?group=${encodeURIComponent(group)}`}
//             >
//               {group}
//             </Link>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export function ShopCategoryMenu({
//   close,
// }: {
//   close: () => void;
// }) {
//   const [categories, setCategories] = useState<CatalogCategory[]>([]);
//   const location = useLocation();
//   const [opened, setOpened] = useState(false);

//   useEffect(() => {
//     const controller = new AbortController();

//     fetch(`${BASE}/react/api/catalog/categories`, {
//       credentials: "include",
//       signal: controller.signal,
//     })
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Category menu is unavailable");
//         }

//         return response.json();
//       })
//       .then((result) => {
//         setCategories(
//           Array.isArray(result.categories)
//             ? result.categories
//             : []
//         );
//       })
//       .catch(() => {
//         // Show the All Products link as a fallback.
//       });

//     return () => controller.abort();
//   }, []);

//   useEffect(() => {
//     setOpened(false);
//   }, [location.pathname, location.search]);

//   const categoryIds = new Set(
//     categories.map((category) => category.id)
//   );

//   const roots = categories.filter(
//     (category) =>
//       !category.parent_id ||
//       !categoryIds.has(category.parent_id) ||
//       category.parent_id === category.id
//   );

//   function go() {
//     setOpened(false);
//     close();
//   }

//   return (
//     <div className="ec-shop-menu">
//       <button
//         type="button"
//         className="ec-shop-trigger"
//         aria-expanded={opened}
//         aria-controls="ec-shop-contents"
//         onClick={() => setOpened((current) => !current)}
//       >
//         Categories
//         <span aria-hidden="true">▾</span>
//       </button>

//       {opened && (
//         <div
//           id="ec-shop-contents"
//           className="ec-shop-dropdown"
//           role="navigation"
//           aria-label="Product categories and subcategories"
//         >
//           <Link
//             className="ec-shop-all"
//             to="/categories"
//             onClick={go}
//           >
//             All Products
//           </Link>

//           {roots.map((category) => (
//             <CategoryBranch
//               category={category}
//               categories={categories}
//               close={go}
//               key={category.id}
//             />
//           ))}

//           {!roots.length && (
//             <p className="ec-shop-empty">
//               Categories will appear after products are added.
//             </p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// import { useEffect, useMemo, useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import type { CatalogCategory } from "../services/coreCommerceApi";

// const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

// function getChildren(
//   categories: CatalogCategory[],
//   parentId: string
// ) {
//   return categories.filter(
//     (category) => (category.parent_id || "") === parentId
//   );
// }

// function groupNames(category: CatalogCategory): string[] {
//   const names = new Map<string, string>();

//   for (const item of category.items || []) {
//     const group = (item.group_name || "").trim();

//     if (group) {
//       names.set(group.toLocaleLowerCase(), group);
//     }
//   }

//   return [...names.values()];
// }

// function collectCategoryColumns(
//   category: CatalogCategory,
//   categories: CatalogCategory[],
//   visited: string[] = []
// ): CatalogCategory[] {
//   if (visited.includes(category.id)) return [];

//   const nextVisited = [...visited, category.id];
//   const descendants = getChildren(categories, category.id);

//   return [
//     category,
//     ...descendants.flatMap((child) =>
//       collectCategoryColumns(child, categories, nextVisited)
//     ),
//   ];
// }

// export function ShopCategoryMenu({
//   close,
// }: {
//   close: () => void;
// }) {
//   const [categories, setCategories] = useState<CatalogCategory[]>([]);
//   const [opened, setOpened] = useState(false);
//   const [activeCategoryId, setActiveCategoryId] = useState("");

//   const location = useLocation();

//   useEffect(() => {
//     const controller = new AbortController();

//     fetch(`${BASE}/react/api/catalog/categories`, {
//       credentials: "include",
//       signal: controller.signal,
//     })
//       .then((response) => {
//         if (!response.ok) {
//           throw new Error("Category menu is unavailable");
//         }

//         return response.json();
//       })
//       .then((result) => {
//         setCategories(
//           Array.isArray(result.categories)
//             ? result.categories
//             : []
//         );
//       })
//       .catch(() => {
//         // Show the All Products link as a fallback.
//       });

//     return () => controller.abort();
//   }, []);

//   useEffect(() => {
//     setOpened(false);
//   }, [location.pathname, location.search]);

//   const categoryIds = useMemo(
//     () => new Set(categories.map((category) => category.id)),
//     [categories]
//   );

//   const roots = useMemo(
//     () =>
//       categories.filter(
//         (category) =>
//           !category.parent_id ||
//           !categoryIds.has(category.parent_id) ||
//           category.parent_id === category.id
//       ),
//     [categories, categoryIds]
//   );

//   const activeCategory = useMemo(
//     () =>
//       roots.find((category) => category.id === activeCategoryId) ||
//       roots[0],
//     [roots, activeCategoryId]
//   );

//   const columns = useMemo(
//     () =>
//       activeCategory
//         ? collectCategoryColumns(activeCategory, categories)
//         : [],
//     [activeCategory, categories]
//   );

//   function go() {
//     setOpened(false);
//     close();
//   }

//   function toggleMenu() {
//     setOpened((current) => !current);
//   }

//   return (
//     <div className="ec-shop-menu">
//       <button
//         type="button"
//         className={`ec-shop-trigger ${opened ? "is-open" : ""}`}
//         aria-expanded={opened}
//         aria-controls="ec-shop-contents"
//         onClick={toggleMenu}
//       >
//         Categories
//         <span className="ec-shop-trigger-arrow" aria-hidden="true">
//           ▾
//         </span>
//       </button>

//       {opened && (
//         <>
//           <button
//             type="button"
//             className="ec-mega-backdrop"
//             aria-label="Close categories menu"
//             onClick={go}
//           />

//           <div
//             id="ec-shop-contents"
//             className="ec-mega-menu"
//             role="navigation"
//             aria-label="Product categories and subcategories"
//           >
//             <div className="ec-mega-inner">
//               <aside className="ec-mega-sidebar">
//                 <div className="ec-mega-sidebar-heading">
//                   <span>SHOP BY CATEGORY</span>
//                 </div>

//                 <Link
//                   to="/categories"
//                   className="ec-mega-all-products"
//                   onClick={go}
//                 >
//                   All Products
//                   <span>›</span>
//                 </Link>

//                 <div className="ec-mega-root-list">
//                   {roots.map((category) => (
//                     <button
//                       key={category.id}
//                       type="button"
//                       className={`ec-mega-root-item ${
//                         activeCategory?.id === category.id
//                           ? "active"
//                           : ""
//                       }`}
//                       onMouseEnter={() =>
//                         setActiveCategoryId(category.id)
//                       }
//                       onFocus={() =>
//                         setActiveCategoryId(category.id)
//                       }
//                       onClick={() =>
//                         setActiveCategoryId(category.id)
//                       }
//                     >
//                       <span>{category.name}</span>
//                       <span className="ec-mega-root-arrow">›</span>
//                     </button>
//                   ))}
//                 </div>
//               </aside>

//               <section className="ec-mega-content">
//                 {activeCategory ? (
//                   <>
//                     <div className="ec-mega-content-heading">
//                       <div>
//                         <span className="ec-mega-eyebrow">
//                           EXPLORE COLLECTION
//                         </span>
//                         <h3>{activeCategory.name}</h3>
//                       </div>

//                       <Link
//                         to={`/categories/${encodeURIComponent(
//                           activeCategory.slug
//                         )}`}
//                         onClick={go}
//                         className="ec-mega-view-all"
//                       >
//                         View All <span>→</span>
//                       </Link>
//                     </div>

//                     <div className="ec-mega-columns">
//                       {columns.map((category) => {
//                         const groups = groupNames(category);
//                         const descendants = getChildren(
//                           categories,
//                           category.id
//                         );

//                         if (
//                           category.id !== activeCategory.id &&
//                           groups.length === 0 &&
//                           descendants.length === 0
//                         ) {
//                           return null;
//                         }

//                         return (
//                           <div
//                             className="ec-mega-column"
//                             key={category.id}
//                           >
//                             <Link
//                               to={`/categories/${encodeURIComponent(
//                                 category.slug
//                               )}`}
//                               className="ec-mega-column-title"
//                               onClick={go}
//                             >
//                               {category.name}
//                             </Link>

//                             <div className="ec-mega-column-links">
//                               {groups.map((group) => (
//                                 <Link
//                                   key={group}
//                                   to={`/categories/${encodeURIComponent(
//                                     category.slug
//                                   )}?group=${encodeURIComponent(group)}`}
//                                   onClick={go}
//                                 >
//                                   {group}
//                                 </Link>
//                               ))}

//                               {descendants.map((child) => (
//                                 <Link
//                                   key={child.id}
//                                   to={`/categories/${encodeURIComponent(
//                                     child.slug
//                                   )}`}
//                                   onClick={go}
//                                 >
//                                   {child.name}
//                                 </Link>
//                               ))}
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   </>
//                 ) : (
//                   <p className="ec-shop-empty">
//                     Categories will appear after products are added.
//                   </p>
//                 )}
//               </section>
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { CatalogCategory } from "../services/coreCommerceApi";

const BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

interface MegaSection {
  key: string;
  title: string;
  slug: string;
  links: { label: string; to: string }[];
}

function getChildren(
  categories: CatalogCategory[],
  parentId: string
) {
  return categories.filter(
    (category) => (category.parent_id || "") === parentId
  );
}

function groupNames(category: CatalogCategory): string[] {
  const names = new Map<string, string>();

  for (const item of category.items || []) {
    const group = (item.group_name || "").trim();

    if (group) {
      names.set(group.toLocaleLowerCase(), group);
    }
  }

  return [...names.values()];
}

function collectCategoryColumns(
  category: CatalogCategory,
  categories: CatalogCategory[],
  visited: string[] = []
): CatalogCategory[] {
  if (visited.includes(category.id)) return [];

  const nextVisited = [...visited, category.id];
  const descendants = getChildren(categories, category.id);

  return [
    category,
    ...descendants.flatMap((child) =>
      collectCategoryColumns(child, categories, nextVisited)
    ),
  ];
}

function buildMegaSections(
  activeCategory: CatalogCategory,
  categories: CatalogCategory[]
): MegaSection[] {
  const rawColumns = collectCategoryColumns(activeCategory, categories);
  const sections: MegaSection[] = [];

  for (const category of rawColumns) {
    const groups = groupNames(category);
    const descendants = getChildren(categories, category.id);

    if (
      category.id !== activeCategory.id &&
      groups.length === 0 &&
      descendants.length === 0
    ) {
      continue;
    }

    const links = [
      ...groups.map((group) => ({
        label: group,
        to: `/categories/${encodeURIComponent(
          category.slug
        )}?group=${encodeURIComponent(group)}`,
      })),
      ...descendants.map((child) => ({
        label: child.name,
        to: `/categories/${encodeURIComponent(child.slug)}`,
      })),
    ];

    sections.push({
      key: category.id,
      title: category.name,
      slug: category.slug,
      links,
    });
  }

  return sections;
}

function distributeSections(
  sections: MegaSection[],
  columnCount: number
): MegaSection[][] {
  const columns: MegaSection[][] = Array.from(
    { length: columnCount },
    () => []
  );

  sections.forEach((section, index) => {
    columns[index % columnCount].push(section);
  });

  return columns.filter((col) => col.length > 0);
}

export function ShopCategoryMenu({
  close,
}: {
  close: () => void;
}) {
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  const [opened, setOpened] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState("");

  const location = useLocation();

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${BASE}/react/api/catalog/categories`, {
      credentials: "include",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Category menu is unavailable");
        }

        return response.json();
      })
      .then((result) => {
        setCategories(
          Array.isArray(result.categories)
            ? result.categories
            : []
        );
      })
      .catch(() => {
        // Show the All Products link as a fallback.
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    setOpened(false);
  }, [location.pathname, location.search]);

  const categoryIds = useMemo(
    () => new Set(categories.map((category) => category.id)),
    [categories]
  );

  const roots = useMemo(
    () =>
      categories.filter(
        (category) =>
          !category.parent_id ||
          !categoryIds.has(category.parent_id) ||
          category.parent_id === category.id
      ),
    [categories, categoryIds]
  );

  const activeCategory = useMemo(
    () =>
      roots.find((category) => category.id === activeCategoryId) ||
      roots[0],
    [roots, activeCategoryId]
  );

  const columns = useMemo(() => {
    if (!activeCategory) return [];
    const sections = buildMegaSections(activeCategory, categories);
    return distributeSections(sections, 4);
  }, [activeCategory, categories]);

  function go() {
    setOpened(false);
    close();
  }

  function toggleMenu(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    setOpened((current) => !current);
  }

  return (
    <div className="ec-shop-menu">
      <button
        type="button"
        className={`ec-shop-trigger ${opened ? "is-open" : ""}`}
        aria-expanded={opened}
        aria-controls="ec-shop-contents"
        onClick={toggleMenu}
      >
        <span className="ec-shop-trigger-label">Categories</span>
        <span className="ec-shop-trigger-arrow" aria-hidden="true">
          {opened ? "▴" : "▾"}
        </span>
      </button>

      {opened && (
        <>
          <button
            type="button"
            className="ec-mega-backdrop"
            aria-label="Close categories menu"
            onClick={go}
          />

          <div
            id="ec-shop-contents"
            className="ec-mega-menu"
            role="navigation"
            aria-label="Product categories and subcategories"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ec-mega-inner">
              <aside className="ec-mega-sidebar">
                <div className="ec-mega-root-list">
                  {roots.map((category) => {
                    const isActive = activeCategory?.id === category.id;

                    return (
                      <button
                        key={category.id}
                        type="button"
                        className={`ec-mega-root-item ${
                          isActive ? "active" : ""
                        }`}
                        onMouseEnter={() =>
                          setActiveCategoryId(category.id)
                        }
                        onFocus={() =>
                          setActiveCategoryId(category.id)
                        }
                        onClick={() =>
                          setActiveCategoryId(category.id)
                        }
                      >
                        <span>{category.name}</span>
                        {isActive && (
                          <span
                            className="ec-mega-root-arrow"
                            aria-hidden="true"
                          >
                            ›
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </aside>

              <section className="ec-mega-content">
                {activeCategory ? (
                  <div className="ec-mega-columns">
                    {columns.map((colSections, colIndex) => (
                      <div className="ec-mega-column" key={colIndex}>
                        {colSections.map((section) => (
                          <div
                            className="ec-mega-group"
                            key={section.key}
                          >
                            <Link
                              to={`/categories/${encodeURIComponent(
                                section.slug
                              )}`}
                              className="ec-mega-column-title"
                              onClick={go}
                            >
                              {section.title}
                            </Link>

                            <div className="ec-mega-column-links">
                              {section.links.map((link) => (
                                <Link
                                  key={`${section.key}-${link.label}`}
                                  to={link.to}
                                  onClick={go}
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="ec-shop-empty">
                    Categories will appear after products are added.
                  </p>
                )}
              </section>
            </div>
          </div>
        </>
      )}
    </div>
  );
}