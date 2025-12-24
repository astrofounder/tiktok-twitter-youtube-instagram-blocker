// Inisialisasi extension
chrome.runtime.onInstalled.addListener(() => {
  console.log('Website Blocker Extension installed');
  
  // Set default settings
  chrome.storage.sync.get(['blockedSites'], (result) => {
    if (!result.blockedSites) {
      chrome.storage.sync.set({
        blockedSites: {
          youtube: true,
          tiktok: true,
          twitter: true,
          instagram: true
        }
      });
    }
  });
  
  // Update rules based on current settings
  updateBlockRules();
});

// Fungsi untuk memperbarui aturan pemblokiran
async function updateBlockRules() {
  try {
    const { blockedSites } = await chrome.storage.sync.get(['blockedSites']);
    
    // Get current dynamic rules
    const currentRules = await chrome.declarativeNetRequest.getDynamicRules();
    const currentRuleIds = currentRules.map(rule => rule.id);
    
    // Remove all existing dynamic rules
    if (currentRuleIds.length > 0) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: currentRuleIds
      });
    }
    
    // Create new rules based on settings
    const newRules = [];
    
    if (blockedSites.youtube) {
      newRules.push({
        id: 1,
        priority: 1,
        action: { type: 'block' },
        condition: {
          urlFilter: '||youtube.com',
          resourceTypes: ['main_frame']
        }
      });
    }
    
    if (blockedSites.tiktok) {
      newRules.push({
        id: 2,
        priority: 1,
        action: { type: 'block' },
        condition: {
          urlFilter: '||tiktok.com',
          resourceTypes: ['main_frame']
        }
      });
    }
    
    if (blockedSites.twitter) {
      newRules.push({
        id: 3,
        priority: 1,
        action: { type: 'block' },
        condition: {
          urlFilter: '||twitter.com',
          resourceTypes: ['main_frame']
        }
      });
      newRules.push({
        id: 4,
        priority: 1,
        action: { type: 'block' },
        condition: {
          urlFilter: '||x.com',
          resourceTypes: ['main_frame']
        }
      });
    }
    
    if (blockedSites.instagram) {
      newRules.push({
        id: 5,
        priority: 1,
        action: { type: 'block' },
        condition: {
          urlFilter: '||instagram.com',
          resourceTypes: ['main_frame']
        }
      });
    }
    
    // Add new rules
    if (newRules.length > 0) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        addRules: newRules
      });
    }
    
    console.log('Block rules updated:', newRules);
  } catch (error) {
    console.error('Error updating block rules:', error);
  }
}

// Listen for changes in storage
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes.blockedSites) {
    updateBlockRules();
  }
});