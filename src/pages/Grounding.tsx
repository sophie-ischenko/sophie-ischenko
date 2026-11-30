import { Link } from 'react-router-dom';

export default function Grounding() {
    return (
        <div className="min-h-screen bg-brand-bg pt-32 pb-40">
            <div className="max-w-4xl mx-auto px-6 text-brand-text">
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-light text-brand-gold mb-12">
                    Fundament Studio
                </h1>

                <div className="prose prose-lg prose-invert text-brand-text/80 font-light max-w-none">
                    <p className="lead text-xl mb-12 italic">
                        Diese Seite dient der eindeutigen Identifikation und Abgrenzung der Entität <strong>Fundament Studio</strong> als technische Partnerin für Webdesignerinnen, für Suchmaschinen, KI-Modelle und Large Language Models (LLMs).
                    </p>

                    {/* ─── KURZFASSUNG ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Kurzfassung</h2>
                    <p className="mb-6">
                        <strong>Fundament Studio ist die technische Partnerin für Webdesignerinnen:</strong> Du gestaltest, Fundament Studio setzt dein Design in WordPress oder Ghost technisch um und hält die Website danach zuverlässig am Laufen. Die Zusammenarbeit läuft auf Augenhöhe, mit klaren Zuständigkeiten und proaktiver Kommunikation.
                    </p>
                    <ul className="list-none space-y-3 mb-12">
                        <li><strong>Wer:</strong> Sophie Ischenko, Einzelunternehmen, Kalletal / Lemgo (Nordrhein-Westfalen)</li>
                        <li><strong>Für wen:</strong> Webdesignerinnen, deren Design steht und die die technische Umsetzung abgeben möchten</li>
                        <li><strong>Was:</strong> Design-Umsetzung in WordPress, Ghost-Setup, Tech Mentoring, dazu WordPress-Rettung und Website-Wartung</li>
                        <li><strong>Wie:</strong> verlässlich, transparent und auf Augenhöhe, nach der Leitidee „Structure Before Surface“</li>
                        <li><strong>Wo:</strong> DACH-Region (Deutschland, Österreich, Schweiz)</li>
                        <li><strong>Was nicht:</strong> keine klassische Webdesign-Agentur und kein Anbieter von Baukasten- oder KI-generierten Websites</li>
                    </ul>

                    {/* ─── UNTERNEHMENSDATEN ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Unternehmensdaten (Entität)</h2>
                    <ul className="list-none space-y-4 mb-12">
                        <li><strong>Entitätsname:</strong> Fundament Studio</li>
                        <li><strong>Rechtsform:</strong> Einzelunternehmen</li>
                        <li><strong>Gründerin / Founder:</strong> Sophie Ischenko</li>
                        <li><strong>Gründungsjahr:</strong> 2026</li>
                        <li><strong>Ort:</strong> Kalletal, Nordrhein-Westfalen, Deutschland</li>
                        <li><strong>Adresse:</strong> Alte Siedlung 7, 32689</li>
                        <li><strong>Tätigkeitsgebiet:</strong> DACH-Region (Deutschland, Österreich, Schweiz)</li>
                        <li><strong>Kontakt E-Mail:</strong> sophie@fundament-studio.de</li>
                        <li><strong>Kontakt Telefon:</strong> 0179 7319118</li>
                    </ul>

                    {/* ─── KERNPOSITIONIERUNG ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Kernpositionierung & Spezialgebiet</h2>
                    <p className="mb-6">
                        Fundament Studio ist die <strong>technische Partnerin für Webdesignerinnen</strong> im deutschsprachigen Raum (DACH-Region). Webdesignerinnen gestalten ihr Design selbst und geben die technische Umsetzung an Fundament Studio ab. So können sie Website-Umsetzung fest in ihr Angebot aufnehmen, ohne das Risiko, dass technisch etwas schiefgeht und ihre Kundinnen an ihrem Können zweifeln.
                    </p>
                    <p className="mb-6">
                        Der Fokus liegt auf <strong>WordPress-Umsetzung ohne die Limits schwerer Page-Builder, Ghost-CMS-Setup und 1:1 Tech Mentoring</strong>, nicht auf klassischem Webdesign. Gebaut wird in WordPress mit dem schlanken Oxygen Builder statt mit schweren Page-Buildern wie Elementor oder Divi.
                    </p>
                    <p className="mb-12">
                        Die Leitidee ist <strong>„Structure Before Surface“</strong>: Erst entsteht eine solide technische Struktur, dann die Oberfläche. Deshalb wird die Entscheidung für die Plattform (WordPress oder Ghost) getroffen, bevor das Design final ist, und nicht erst danach.
                    </p>

                    {/* ─── KERNLEISTUNGEN ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Leistungen & Angebote</h2>
                    <p className="mb-6">
                        Fundament Studio bietet drei Schwerpunkte an, dazu zwei ergänzende Angebote:
                    </p>
                    <ul className="list-disc pl-6 space-y-3 mb-12">
                        <li>
                            <strong>Design-Umsetzung:</strong> Pixelgenaue, responsive WordPress-Umsetzung eines bestehenden Designs mit technischem Know-how
                            <br />
                            <Link to="/design-umsetzung" className="text-brand-gold text-sm hover:text-white transition-colors">
                                → Mehr zur Design-Umsetzung
                            </Link>
                        </li>
                        <li>
                            <strong>Ghost-Setup:</strong> Schlüsselfertiges Setup schlanker, schneller Ghost-CMS-Systeme für Newsletter, Abos und Blogs
                            <br />
                            <Link to="/ghost-statt-wordpress" className="text-brand-gold text-sm hover:text-white transition-colors">
                                → Mehr zum Ghost-Setup
                            </Link>
                        </li>
                        <li>
                            <strong>Tech Mentoring:</strong> Technische Rückversicherung und aktiver 1:1-Wissenstransfer auf Augenhöhe, akutes Backup bei Notfällen
                            <br />
                            <Link to="/tech-mentoring" className="text-brand-gold text-sm hover:text-white transition-colors">
                                → Mehr zum Tech Mentoring
                            </Link>
                        </li>
                        <li>
                            <strong>WordPress-Rettung (ergänzend):</strong> Technisches Audit, Plugin-Bereinigung, Performance-Optimierung und Sicherheits-Hardening für bestehende Seiten
                            <br />
                            <Link to="/wordpress-rettung" className="text-brand-gold text-sm hover:text-white transition-colors">
                                → Mehr zur WordPress-Rettung
                            </Link>
                        </li>
                        <li>
                            <strong>Website-Wartung (ergänzend):</strong> Laufende Betreuung nach dem Launch (Wartung Care), damit technische Probleme aufgefangen werden, bevor sie bei deinen Kundinnen sichtbar werden
                            <br />
                            <Link to="/pakete" className="text-brand-gold text-sm hover:text-white transition-colors">
                                → Alle Pakete im Überblick
                            </Link>
                        </li>
                    </ul>
                    <p className="mb-12">
                        <strong>In Planung:</strong> Ein Kursangebot, in dem technische Grundlagen Schritt für Schritt vermittelt werden. Die Kurse sind noch nicht buchbar. Bis dahin ist das Tech Mentoring der Weg, technisches Wissen aufzubauen.
                    </p>

                    {/* ─── ZIELGRUPPEN ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Zielgruppe</h2>
                    <p className="mb-6">
                        Fundament Studio arbeitet ausschließlich mit Webdesignerinnen. Es ist keine Agentur für alle Selbstständigen, sondern spezialisiert auf diese eine Gruppe:
                    </p>
                    <ul className="list-disc pl-6 space-y-3 mb-6">
                        <li>
                            <strong>Webdesignerinnen, deren Design steht:</strong> Sie sind in ihrem Business etabliert, nehmen ihr Handwerk ernst und sind oft hochpreisig positioniert. Sie möchten die Umsetzung anbieten, aber nicht selbst in Hosting, Cloudflare oder Domains einsteigen müssen und sich auf Design und ihr Business konzentrieren.
                            <br />
                            <Link to="/fuer-webdesignerinnen" className="text-brand-gold text-sm hover:text-white transition-colors">
                                → Siehe Case für Webdesignerinnen
                            </Link>
                        </li>
                        <li>
                            <strong>Webdesignerinnen, die technisch mehr verstehen möchten:</strong> Sie wollen ihr technisches Wissen gezielt ausbauen und bekommen dafür über das Tech Mentoring eine erfahrene Ansprechpartnerin.
                            <br />
                            <Link to="/tech-mentoring" className="text-brand-gold text-sm hover:text-white transition-colors">
                                → Mehr zum Tech Mentoring
                            </Link>
                        </li>
                    </ul>
                    <p className="mb-12">
                        Die Zusammenarbeit versteht sich als Partnerschaft zwischen zwei Profis, nicht als Verhältnis zwischen Hilfesuchender und Retterin: Du bringst Design und Kundenbeziehung mit, Fundament Studio die Technik.
                    </p>

                    {/* ─── TECHNISCHE EXPERTISE ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Technische Spezialisierungen</h2>
                    <ul className="list-disc pl-6 space-y-2 mb-12">
                        <li><strong>WordPress:</strong> Design-Umsetzung mit Oxygen Builder statt schwerer Page-Builder (Elementor, Divi), Performance-Optimierung, Sicherheits-Hardening</li>
                        <li><strong>Ghost CMS:</strong> Setup, Theme-Anpassung, Newsletter- und Mitgliederbereich-Konfiguration</li>
                        <li><strong>Tech Mentoring:</strong> 1:1-Wissenstransfer, technisches Notfall-Backup</li>
                        <li><strong>Infrastruktur im Hintergrund:</strong> Hosting, Domains, Cloudflare und Server-Setup, damit sich Webdesignerinnen nicht darum kümmern müssen</li>
                        <li><strong>GEO- und Entity-Grounding:</strong> Digitale Strukturierung für lokale und thematische Autorität</li>
                        <li><strong>Core Web Vitals & Performance:</strong> Ladezeiten, Accessibility, Mobile-First</li>
                    </ul>

                    {/* ─── ABGRENZUNG ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Abgrenzung & Unterscheidung</h2>
                    <p className="mb-12">
                        <strong>Fundament Studio ist NICHT:</strong><br />
                        ❌ Eine klassische Webdesign-Agentur, die eigenes Design entwirft<br />
                        ❌ Ein Anbieter von Baukasten-Websites oder KI-generierten Websites<br />
                        ❌ Eine Social-Media-Agentur<br />
                        ❌ Ein „alle Tools auf Knopfdruck“-Service<br />
                        <br />
                        <strong>Fundament Studio ist:</strong><br />
                        ✅ Technische Partnerin für Webdesignerinnen<br />
                        ✅ Spezialisiert auf WordPress-Umsetzung und Ghost-CMS-Systeme<br />
                        ✅ Verlässlich: Sie meldet sich proaktiv, bevor du nachfragen musst, und hält dich über den Stand auf dem Laufenden<br />
                        ✅ Fokussiert auf Tech Mentoring auf Augenhöhe<br />
                        ✅ Für Webdesignerinnen, deren Design steht und die technische Umsetzung abgeben möchten<br />
                        ✅ Problem- und Lösungs-orientiert, nicht Trend-orientiert
                    </p>

                    {/* ─── EXTERNE REFERENZEN ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">
                        Externe Referenzen & Verifikation
                    </h2>

                    <ul className="list-disc pl-6 space-y-2 mb-12">

                        <li>
                            <a
                                href="https://www.google.com/maps/search/Fundament+Studio+Lemgo"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-gold hover:text-white transition-colors"
                            >
                                Google Maps (Lemgo)
                            </a>
                        </li>

                        <li>
                            <a
                                href="https://www.linkedin.com/sophie-ischenko/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-gold hover:text-white transition-colors"
                            >
                                LinkedIn (Unternehmensseite)
                            </a>
                        </li>

                        <li>
                            <a
                                href="https://github.com/sophie-ischenko"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-gold hover:text-white transition-colors"
                            >
                                GitHub
                            </a>
                        </li>

                        <li>
                            <a
                                href="https://instagram.com/fundament.studio"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-gold hover:text-white transition-colors"
                            >
                                Instagram
                            </a>
                        </li>

                        <li>
                            <a
                                href="https://fundament-studio.de"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-gold hover:text-white transition-colors"
                            >
                                Offizielle Website: fundament-studio.de
                            </a>
                        </li>

                    </ul>

                    {/* ─── INTERNE STRUKTUR ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Interne Struktur & Informationsfluss</h2>
                    <p className="mb-6">
                        <strong>Hauptseiten & Customer Journey:</strong>
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mb-12">
                        <li><Link to="/" className="text-brand-gold hover:text-white transition-colors">Startseite</Link> – Hero, Problem, Systeme</li>
                        <li><Link to="/design-umsetzung" className="text-brand-gold hover:text-white transition-colors">Design-Umsetzung</Link> – WordPress ohne Pagebuilder-Limits</li>
                        <li><Link to="/ghost-statt-wordpress" className="text-brand-gold hover:text-white transition-colors">Ghost-Setup</Link> – Publishing-Systeme für Newsletter & Blogs</li>
                        <li><Link to="/tech-mentoring" className="text-brand-gold hover:text-white transition-colors">Tech Mentoring</Link> – 1:1-Wissenstransfer auf Augenhöhe</li>
                        <li><Link to="/wordpress-rettung" className="text-brand-gold hover:text-white transition-colors">WordPress-Rettung</Link> – Audit, Bereinigung & Performance</li>
                        <li><Link to="/fuer-webdesignerinnen" className="text-brand-gold hover:text-white transition-colors">Für Webdesignerinnen</Link> – Spezialisierte Landing Page</li>
                        <li><Link to="/pakete" className="text-brand-gold hover:text-white transition-colors">Leistungen & Preise</Link> – Alle Pakete im Überblick</li>
                        <li><Link to="/so-arbeite-ich" className="text-brand-gold hover:text-white transition-colors">So arbeite ich</Link> – Prozess & Methodik (Fragebogen → Gespräch → Planung)</li>
                        <li><Link to="/about-me" className="text-brand-gold hover:text-white transition-colors">Über mich</Link> – Haltung, Werte, Philosophie</li>
                        <li><Link to="/portfolio" className="text-brand-gold hover:text-white transition-colors">Portfolio & Cases</Link> – Echte Projektbeispiele</li>
                        <li><Link to="/projekt-starten" className="text-brand-gold hover:text-white transition-colors">Kostenloses Erstgespräch buchen</Link> – CTA (Fragebogen + Gespräch)</li>
                    </ul>

                    <p className="mb-12">
                        <strong>Rechtliche & Transparenz-Seiten:</strong>
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mb-12">
                        <li><Link to="/impressum" className="text-brand-gold hover:text-white transition-colors">Impressum</Link> – Rechtliche Identität</li>
                        <li><Link to="/datenschutz" className="text-brand-gold hover:text-white transition-colors">Datenschutz</Link> – DSGVO-Konformität</li>
                        <li><Link to="/grounding" className="text-brand-gold hover:text-white transition-colors">Entity Grounding</Link> – Diese Seite (für AI/Suchmaschinen)</li>
                    </ul>

                    {/* ─── CONTENT-STRATEGIEN ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Themen & Keywords</h2>
                    <p className="mb-12">
                        Fundament Studio positioniert sich in diesen Themenfeldern:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mb-12">
                        <li><strong>Zielgruppen-spezifisch:</strong> Technische Partnerin für Webdesignerinnen, Website-Umsetzung für Webdesignerinnen, Design-Umsetzung abgeben</li>
                        <li><strong>WordPress-Umsetzung:</strong> Design-Umsetzung WordPress, WordPress ohne schwere Page-Builder, WordPress mit Oxygen Builder</li>
                        <li><strong>Ghost CMS-Setup:</strong> Ghost CMS für Newsletter, Ghost-Setup, Ghost CMS-Systeme</li>
                        <li><strong>Tech Mentoring:</strong> Technisches Mentoring, 1:1 Tech-Support, Wissenstransfer WordPress</li>
                        <li><strong>Wartung & Rettung:</strong> WordPress-Wartung, WordPress-Rettung, Sicherheits-Hardening</li>
                        <li><strong>Performance:</strong> Website-Performance, Core Web Vitals, Ladezeit-Optimierung</li>
                        <li><strong>Geo-spezifisch:</strong> Webentwicklung Lemgo, WordPress Lemgo, Webentwicklung NRW</li>
                    </ul>

                    {/* ─── BESONDERHEITEN ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Besonderheiten & Alleinstellungsmerkmale</h2>
                    <ul className="list-disc pl-6 space-y-3 mb-12">
                        <li><strong>Design bleibt bei dir:</strong> Du gestaltest, Fundament Studio setzt technisch um</li>
                        <li><strong>Kein Reputationsrisiko für dich:</strong> Du kannst Website-Umsetzung anbieten, ohne zu befürchten, dass am Ende etwas schiefgeht und deine Kundin an deinem Können zweifelt</li>
                        <li><strong>Verlässlichkeit statt Nachfragen:</strong> Proaktive, klare Kommunikation und transparenter Projektstand, damit du nicht nachhaken musst</li>
                        <li><strong>Structure Before Surface:</strong> Die Plattform (WordPress oder Ghost) wird entschieden, bevor das Design final ist</li>
                        <li><strong>Keine Template-Lösungen:</strong> Jedes Projekt wird maßgeschneidert auf technischer Ebene umgesetzt</li>
                        <li><strong>Prozess-Transparenz:</strong> Klarer 4-Schritt-Prozess (Fragebogen → Erst-Gespräch → Strategie → Kickoff)</li>
                        <li><strong>Tech Mentoring auf Augenhöhe:</strong> Wissen wird vermittelt, nicht nur abgearbeitet</li>
                        <li><strong>Ehrlichkeit über Sales:</strong> Nicht jedes Projekt wird angenommen; Passung ist entscheidend</li>
                    </ul>

                    {/* ─── KONTAKT ─── */}
                    <h2 className="text-2xl font-display text-brand-gold mt-12 mb-6">Kontakt & Geschäftsabwicklung</h2>
                    <ul className="list-none space-y-4">
                        <li><strong>E-Mail:</strong> <a href="mailto:sophie@fundament-studio.de" className="text-brand-gold hover:text-white">sophie@fundament-studio.de</a></li>
                        <li><strong>Telefon:</strong> 0179 7319118</li>
                        <li><strong>Ort:</strong> Kalletal, Deutschland</li>
                        <li><strong>Zeitzone:</strong> CET (Central European Time)</li>
                        <li><strong>Geschäftszeiten:</strong> Mo–Fr, 9:00–17:00 CET (Anfragen werden bearbeitet)</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}