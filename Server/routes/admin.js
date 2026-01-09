router.get('/admin/documents', authenticateAdmin, async (req, res) => {
  try {
    const docs = await Document.find(); // or your model name

    const aiResults = await Promise.all(docs.map(async doc => {
      const analysis = await runOCRValidation(doc); // your AI logic
      return {
        _id: doc._id,
        user: doc.user,
        buildingPlan: doc.buildingPlanPath,
        occupancyCert: doc.occupancyCertPath,
        status: analysis.status,
        correction: analysis.suggestion
      };
    }));

    res.json(aiResults);
  } catch (err) {
    res.status(500).json({ message: 'Error loading document data' });
  }
});
