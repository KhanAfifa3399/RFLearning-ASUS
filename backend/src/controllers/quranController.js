const sampleSurahs = [
  { id: 1, name: 'Al-Fatihah', englishName: 'The Opening', ayahCount: 7 },
  { id: 2, name: 'Al-Baqarah', englishName: 'The Cow', ayahCount: 286 },
];

function listSurahs(req, res) {
  res.json({ surahs: sampleSurahs });
}

function getAyahs(req, res) {
  const surah = sampleSurahs.find((item) => item.id === Number(req.params.surahId));
  if (!surah) return res.status(404).json({ message: 'Surah not found' });

  res.json({
    surah,
    ayahs: Array.from({ length: surah.ayahCount }, (_, index) => ({
      id: index + 1,
      text: `Ayah ${index + 1} from ${surah.name}`,
      translation: 'Sample translation for learning flow.'
    }))
  });
}

module.exports = { listSurahs, getAyahs };
