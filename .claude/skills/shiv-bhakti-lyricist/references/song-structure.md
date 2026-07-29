# Song Structure & Tag Glossary for AI Music Generators

These are the bracketed section tags Suno AI, Udio, and Musicful read as rhythm/energy cues.
Put each tag on its own line directly above the lyric block it governs.

## Tag glossary

| Tag | Purpose | Typical BPM / feel |
|---|---|---|
| `[Intro]` | Instrumental or chant-only opening; sets instrumentation before vocals | 90-110 BPM, building |
| `[Mukhda]` | The catchy opening hook line(s) — Hindi/Bhojpuri film-bhajan term for the song's signature phrase, usually repeated later as the chorus | matches chorus tempo |
| `[Verse]` | Narrative lyrics — Shiva's story, the devotee's longing, the journey (Kanwar walk, temple visit) | steady, slightly below chorus energy |
| `[Chorus]` | The main repeated hook — highest melodic payoff, often built from the Mukhda | full-band, 120-150 BPM |
| `[Bridge]` | Tempo/energy pivot — often where a slower Sanskrit stotram or a key emotional turn lands | can drop tempo before the next high point |
| `[Sanskrit Stotra Drop]` | A stotram/mantra passage quoted in full, given its own space to breathe or hit hard | either meditative (60-80 BPM) or percussive-chant (140+ BPM) depending on which stotram |
| `[High Energy Drop]` | The song's peak — dhol/nagara hits, group chant, biggest moment | 150-170 BPM |
| `[Fast BPM Beat]` | Sustained fast rhythmic section, good for Bol Bam walking-chant sections | 150-165 BPM |
| `[Outro]` | Closing chant/fade — where the song resolves | tempo eases down, or ends on a final chant hit |

You can also use `[Pre-Chorus]` or `[Instrumental Break]` if a song's arc calls for it — these
five core ones plus those two cover nearly every devotional song shape.

## Timing guide for a 3-5 minute song

A full song should have roughly 9-14 tagged sections. A reliable skeleton:

```
[Intro]                      ~15s
[Mukhda]                     ~20s
[Verse 1]                    ~30s
[Chorus]                     ~25s
[Verse 2]                    ~30s
[Chorus]                     ~25s
[Bridge] / [Sanskrit Stotra Drop]   ~30-40s
[High Energy Drop] / [Fast BPM Beat] ~30-40s
[Chorus] (final, often layered/bigger) ~25s
[Outro]                       ~20-30s
```

That's roughly 4-5 minutes; drop a verse/chorus repeat to land closer to 3 minutes.

## Worked template 1 — Bhojpuri Bol Bam Anthem (high energy)

```
Genre: Bhojpuri Bol Bam Anthem | Fast Dhol & Nagara Beat | 155 BPM | Powerful Male Lead + Group Chant Response

[Intro]
(dhol builds, distant "बम बम भोले" chant call-and-response)

[Mukhda]
काँवर लेके चलल बा हम, गंगा तीरे तीरे हो
बोल बम बोल बम, संग चले सब भाई रे

[Verse 1]
भोर भइल अरु निकलल कदम, कांवर कांधे धइले
जय भोलेनाथ के नारा लगा के, मन में उमंग समाइले

[Chorus]
बम बम भोले, बम बम भोले
हर हर महादेव बोल रे
काँवरिया संग चलल बा टोली
शिव के दरबार खोल रे

[Verse 2]
गंगाजल भर के लेके चलनी, बाबा धाम पहुँचाइब
जट में गंगा, माथे चंदा, सुमिरन तोहरे गाइब

[Chorus]
बम बम भोले, बम बम भोले
हर हर महादेव बोल रे
काँवरिया संग चलल बा टोली
शिव के दरबार खोल रे

[Sanskrit Stotra Drop] — Fast, chant-style
जटाटवीगलज्जलप्रवाहपावितस्थले
गलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम् ।
डमड्डमड्डमड्डमन्निनादवड्डमर्वयं
चकार चण्डताण्डवं तनोतु नः शिवः शिवम् ॥

[High Energy Drop] [Fast BPM Beat]
बोल बम! बोल बम! बोल बम! बोल बम!
हर हर महादेव! हर हर महादेव!
(dhol and nagara at full intensity, crowd chant layered over lead vocal)

[Chorus] (final, layered/bigger)
बम बम भोले, बम बम भोले
हर हर महादेव बोल रे
काँवरिया संग चलल बा टोली
शिव के दरबार खोल रे

[Outro]
ॐ नमः शिवाय... ॐ नमः शिवाय...
(chant fades with dhol hits, final "बम भोले!" shout)
```

## Worked template 2 — Sanskrit-Hindi Fusion Arti (slower, devotional)

```
Genre: Hindi Shiv Bhajan | Sanskrit-Hindi Fusion | Harmonium & Tabla | 85 BPM building to 110 BPM | Warm Devotional Male/Female Duet

[Intro]
(harmonium drone, temple bell, single flute line)

[Mukhda]
भोले भंडारी, करुणा के सागर
शिव शंकर, महादेव मेरे

[Verse 1]
चंद्रमा माथे शोभे, गंगा जटा में समाए
त्रिशूल डमरू धारे, भक्तों के कष्ट मिटाए

[Chorus]
शिव शंकर भोलेनाथ, तेरे चरणों में प्रणाम
ओम नमः शिवाय, ओम नमः शिवाय

[Verse 2]
नीलकंठ बन विष पीया, जग का किया कल्याण
भस्म रमाए तन पर सुंदर, अद्भुत तेरी शान

[Bridge] [Sanskrit Stotra Drop] — slow, meditative
नमामीशमीशान निर्वाणरूपं विभुं व्यापकं ब्रह्मवेदस्वरूपम् ।
निजं निर्गुणं निर्विकल्पं निरीहं चिदाकाशमाकाशवासं भजेऽहम् ॥

[Chorus]
शिव शंकर भोलेनाथ, तेरे चरणों में प्रणाम
ओम नमः शिवाय, ओम नमः शिवाय

[Outro] — tempo eases, arti feel
कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम् ।
सदा वसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि ॥
हर हर महादेव... (fades with bell and harmonium)
```

Use these as adaptable skeletons, not fixed scripts — swap the anchor stotram, regional
flavor, and imagery per `references/stotrams.md` and `references/regional-styles.md` to fit
whatever the user actually asked for.
