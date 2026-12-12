# Soru bankası

Bu klasör `node tools/build-bank.js` ile üretilir. Uygulama bankayı okumaz: sorular çalışma anında aynı şablonlardan üretilir. Banka; soru sayısını doğrulamak, gözden geçirmek ve hatalı soru bildirimlerini bulmak içindir.

Her sorunun `id` alanı kalıcıdır: `g:<beceri>:<zorluk>:<tohum>`. Uygulama içinde `regenById(id)` aynı soruyu birebir geri üretir.

**Toplam: 4735 soru** (kolay 1638, orta 1707, zor 1390). Beceri ve zorluk başına en çok 50 benzersiz soru tutulur.

| Beceri | Bölüm | Şablon | Kolay | Orta | Zor | Toplam |
|---|---|---|---|---|---|---|
| m-arith (Order of Operations) | M | 13 | 50 | 50 | 50 | 150 |
| m-frac (Fractions & Decimals) | M | 12 | 50 | 50 | 50 | 150 |
| m-ratio (Ratios & Rates) | M | 12 | 50 | 50 | 36 | 136 |
| m-lin1 (Linear Equations in One Variable) | M | 12 | 50 | 50 | 50 | 150 |
| r-sv (Subject-Verb Agreement) | RW | 25 | 50 | 50 | 50 | 150 |
| r-tense (Verb Tense) | RW | 16 | 50 | 50 | 50 | 150 |
| r-pron (Pronouns) | RW | 15 | 50 | 50 | 50 | 150 |
| r-punc1 (Commas & Apostrophes) | RW | 17 | 50 | 50 | 50 | 150 |
| m-lin2 (Lines & Slope) | M | 14 | 50 | 50 | 50 | 150 |
| m-sys (Systems of Equations) | M | 11 | 50 | 50 | 50 | 150 |
| m-ineq (Linear Inequalities) | M | 10 | 50 | 50 | 50 | 150 |
| m-pct (Percent Problems) | M | 14 | 50 | 50 | 50 | 150 |
| m-stats (Mean, Median & Range) | M | 14 | 50 | 50 | 50 | 150 |
| m-prob (Probability) | M | 14 | 50 | 50 | 50 | 150 |
| m-geo (Area, Volume & Circles) | M | 16 | 50 | 50 | 50 | 150 |
| m-tri (Right Triangles) | M | 13 | 50 | 50 | 13 | 113 |
| r-punc2 (Sentence Boundaries) | RW | 7 | 50 | 42 | 15 | 107 |
| r-trans (Transitions) | RW | 15 | 50 | 50 | 50 | 150 |
| r-vocab (Words in Context) | RW | 14 | 10 | 50 | 5 | 65 |
| r-parallel (Parallelism & Modifiers) | RW | 11 | 31 | 30 | 13 | 74 |
| r-main (Main Idea & Details) | RW | 9 | 50 | 13 | 5 | 68 |
| m-quad (Quadratics) | M | 13 | 50 | 50 | 50 | 150 |
| m-exp (Exponents & Growth) | M | 13 | 50 | 50 | 50 | 150 |
| m-func (Functions) | M | 12 | 50 | 50 | 50 | 150 |
| m-abs (Absolute Value) | M | 10 | 50 | 50 | 50 | 150 |
| m-circle (Circle Equations) | M | 9 | 50 | 50 | 50 | 150 |
| m-trig (Trigonometry Basics) | M | 10 | 14 | 50 | 33 | 97 |
| r-infer (Inferences) | RW | 10 | 50 | 50 | 8 | 108 |
| r-tone (Tone & Purpose) | RW | 6 | 4 | 8 | 5 | 17 |
| r-evid (Evidence & Data) | RW | 16 | 50 | 50 | 50 | 150 |
| r-struct (Text Structure) | RW | 7 | 12 | 0 | 6 | 18 |
| m-tangent (Discriminant & Tangents) | M | 9 | 50 | 50 | 50 | 150 |
| m-inf (Infinite / No Solution Parameters) | M | 8 | 50 | 50 | 50 | 150 |
| m-rad (Radical & Rational Equations) | M | 10 | 50 | 50 | 42 | 142 |
| m-poly (Polynomials & Remainders) | M | 14 | 50 | 50 | 50 | 150 |
| r-synth (Synthesis & Rhetorical Goals) | RW | 8 | 50 | 50 | 9 | 109 |
| r-cross (Cross-Text Connections) | RW | 6 | 0 | 15 | 0 | 15 |
| r-hard (Advanced Vocabulary) | RW | 8 | 0 | 30 | 0 | 30 |
| r-concise (Concision & Style) | RW | 11 | 17 | 19 | 0 | 36 |
