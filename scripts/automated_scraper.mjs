/**
 * NEXUS_AI AUTOMATED CURRICULUM SCRAPER PROTOCOL
 * 
 * This script safely scrapes target educational technical docs and processes
 * the underlying HTML into structured JSON text blocks.
 * 
 * EXECUTION DIRECTIVE:
 * Run via: node scripts/automated_scraper.mjs
 */

import https from 'https'
import fs from 'fs'
import path from 'path'

// Define target high-value repositories to scrape
const SCRAPE_TARGETS = [
  {
    name: "transformer_basics",
    url: "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro&explaintext&format=json&titles=Transformer_(deep_learning_architecture)"
  },
  {
    name: "numpy_core_docs",
    url: "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro&explaintext&format=json&titles=NumPy"
  }
]

async function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'NexusAI-Academic-Scraper/1.0 (Education-Sandbox)'
      }
    }, (res) => {
      let data = ''
      res.on('data', chunk => data += chunk)
      res.on('end', () => resolve(data))
    }).on('error', err => reject(err))
  })
}

async function runAutomatedHarvest() {
  console.log("🚀 NEXUS_AI: ENGAGING AUTOMATED CONTENT HARVESTER...")
  const results = []

  for (const target of SCRAPE_TARGETS) {
    try {
      console.log(`📡 PINGING: ${target.name} (${target.url.substring(0, 60)}...)`)
      const rawResponse = await fetchPage(target.url)
      const parsed = JSON.parse(rawResponse)
      
      // Extract text from Wikipedia API response payload
      const pages = parsed.query?.pages || {}
      const pageId = Object.keys(pages)[0]
      const rawText = pages[pageId]?.extract || "NO_CONTENT_EXTRACTED"

      // Format text into dynamic UI subsections
      const summaryParagraphs = rawText.split('\n').filter(p => p.trim().length > 50)

      results.push({
        targetName: target.name,
        timestamp: new Date().toISOString(),
        status: "SUCCESS",
        data: {
          title: target.name.toUpperCase().replace(/_/g, ' '),
          lead: summaryParagraphs[0] || "Loading dynamic metrics...",
          fullBody: summaryParagraphs
        }
      })
      console.log(`✅ HARVESTED: ${target.name} successfully synchronized.`)
    } catch (e) {
      console.error(`❌ HARVEST FAILURE for ${target.name}:`, e.message)
    }
  }

  // Persist scraped archives to filesystem
  const outputDir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(outputDir)){
      fs.mkdirSync(outputDir);
  }

  const outputPath = path.join(outputDir, 'scraped_curriculum_repository.json')
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf-8')
  
  console.log("\n================================================")
  console.log(`🎉 HARVEST COMPLETE: Database stored successfully!`)
  console.log(`📍 ARCHIVE LOCATION: ${outputPath}`)
  console.log("================================================\n")
}

runAutomatedHarvest()
