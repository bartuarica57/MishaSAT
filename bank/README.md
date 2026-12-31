# Soru bankası

Bu klasör `node tools/build-bank.js` ile üretilir. Uygulama bankayı okumaz: sorular çalışma anında aynı şablonlardan üretilir. Banka; soru sayısını doğrulamak, gözden geçirmek ve hatalı soru bildirimlerini bulmak içindir.

Her sorunun `id` alanı kalıcıdır: `g:<beceri>:<zorluk>:<tohum>`. Uygulama içinde `regenById(id)` aynı soruyu birebir geri üretir.

**Toplam: 6393 soru** (kolay 2262, orta 2314, zor 1817). Beceri ve zorluk başına en çok 70 benzersiz soru tutulur.

| Beceri | Bölüm | Şablon | Kolay | Orta | Zor | Toplam |
|---|---|---|---|---|---|---|
| m-arith (Order of Operations) | M | 13 | 70 | 70 | 70 | 210 |
| m-frac (Fractions & Decimals) | M | 12 | 70 | 70 | 70 | 210 |
| m-ratio (Ratios & Rates) | M | 12 | 70 | 70 | 36 | 176 |
| m-lin1 (Linear Equations in One Variable) | M | 12 | 70 | 70 | 70 | 210 |
| r-sv (Subject-Verb Agreement) | RW | 25 | 70 | 70 | 70 | 210 |
| r-tense (Verb Tense) | RW | 16 | 70 | 70 | 70 | 210 |
| r-pron (Pronouns) | RW | 15 | 70 | 70 | 49 | 189 |
| r-punc1 (Commas & Apostrophes) | RW | 17 | 70 | 70 | 69 | 209 |
| m-lin2 (Lines & Slope) | M | 14 | 70 | 70 | 70 | 210 |
| m-sys (Systems of Equations) | M | 11 | 70 | 70 | 70 | 210 |
| m-ineq (Linear Inequalities) | M | 10 | 70 | 70 | 70 | 210 |
| m-pct (Percent Problems) | M | 14 | 70 | 70 | 70 | 210 |
| m-stats (Mean, Median & Range) | M | 14 | 70 | 70 | 70 | 210 |
| m-prob (Probability) | M | 14 | 70 | 70 | 70 | 210 |
| m-geo (Area, Volume & Circles) | M | 16 | 70 | 70 | 70 | 210 |
| m-tri (Right Triangles) | M | 13 | 70 | 70 | 13 | 153 |
| r-punc2 (Sentence Boundaries) | RW | 7 | 70 | 31 | 6 | 107 |
| r-trans (Transitions) | RW | 15 | 70 | 70 | 35 | 175 |
| r-vocab (Words in Context) | RW | 15 | 10 | 60 | 11 | 81 |
| r-parallel (Parallelism & Modifiers) | RW | 11 | 31 | 30 | 13 | 74 |
| r-main (Main Idea & Details) | RW | 9 | 70 | 13 | 5 | 88 |
| m-quad (Quadratics) | M | 13 | 70 | 70 | 70 | 210 |
| m-exp (Exponents & Growth) | M | 13 | 70 | 70 | 70 | 210 |
| m-func (Functions) | M | 12 | 70 | 70 | 70 | 210 |
| m-abs (Absolute Value) | M | 10 | 70 | 70 | 70 | 210 |
| m-circle (Circle Equations) | M | 9 | 70 | 70 | 70 | 210 |
| m-trig (Trigonometry Basics) | M | 10 | 14 | 70 | 33 | 117 |
| r-infer (Inferences) | RW | 10 | 70 | 70 | 8 | 148 |
| r-tone (Tone & Purpose) | RW | 7 | 4 | 12 | 5 | 21 |
| r-evid (Evidence & Data) | RW | 16 | 70 | 70 | 70 | 210 |
| r-struct (Text Structure) | RW | 9 | 16 | 0 | 7 | 23 |
| m-tangent (Discriminant & Tangents) | M | 9 | 70 | 70 | 70 | 210 |
| m-inf (Infinite / No Solution Parameters) | M | 8 | 70 | 70 | 70 | 210 |
| m-rad (Radical & Rational Equations) | M | 10 | 70 | 70 | 42 | 182 |
| m-poly (Polynomials & Remainders) | M | 14 | 70 | 70 | 70 | 210 |
| r-synth (Synthesis & Rhetorical Goals) | RW | 8 | 70 | 70 | 9 | 149 |
| r-cross (Cross-Text Connections) | RW | 7 | 0 | 19 | 0 | 19 |
| r-hard (Advanced Vocabulary) | RW | 8 | 0 | 30 | 0 | 30 |
| r-concise (Concision & Style) | RW | 12 | 17 | 19 | 6 | 42 |
