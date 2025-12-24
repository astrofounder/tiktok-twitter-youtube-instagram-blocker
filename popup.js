document.addEventListener('DOMContentLoaded', function() {
  const youtubeToggle = document.getElementById('youtube-toggle');
  const tiktokToggle = document.getElementById('tiktok-toggle');
  const twitterToggle = document.getElementById('twitter-toggle');
  const instagramToggle = document.getElementById('instagram-toggle');
  const statusDiv = document.getElementById('status');
  
  // Load current settings
  chrome.storage.sync.get(['blockedSites'], function(result) {
    const blockedSites = result.blockedSites || {
      youtube: true,
      tiktok: true,
      twitter: true,
      instagram: true
    };
    
    // Set toggle states
    youtubeToggle.checked = blockedSites.youtube;
    tiktokToggle.checked = blockedSites.tiktok;
    twitterToggle.checked = blockedSites.twitter;
    instagramToggle.checked = blockedSites.instagram;
    
    updateStatus();
  });
  
  // Add event listeners for toggles
  youtubeToggle.addEventListener('change', function() {
    updateSetting('youtube', this.checked);
  });
  
  tiktokToggle.addEventListener('change', function() {
    updateSetting('tiktok', this.checked);
  });
  
  twitterToggle.addEventListener('change', function() {
    updateSetting('twitter', this.checked);
  });
  
  instagramToggle.addEventListener('change', function() {
    updateSetting('instagram', this.checked);
  });
  
  // Function to update setting
  function updateSetting(site, isBlocked) {
    chrome.storage.sync.get(['blockedSites'], function(result) {
      const blockedSites = result.blockedSites || {};
      blockedSites[site] = isBlocked;
      
      chrome.storage.sync.set({ blockedSites: blockedSites }, function() {
        console.log(`Updated ${site} blocking: ${isBlocked}`);
        updateStatus();
      });
    });
  }
  
  // Function to update status display
  function updateStatus() {
    chrome.storage.sync.get(['blockedSites'], function(result) {
      const blockedSites = result.blockedSites || {};
      const activeCount = Object.values(blockedSites).filter(Boolean).length;
      
      if (activeCount === 0) {
        statusDiv.textContent = 'Tidak ada website yang diblokir';
        statusDiv.className = 'status inactive';
      } else if (activeCount === 4) {
        statusDiv.textContent = 'Semua website diblokir';
        statusDiv.className = 'status active';
      } else {
        const blockedNames = [];
        if (blockedSites.youtube) blockedNames.push('YouTube');
        if (blockedSites.tiktok) blockedNames.push('TikTok');
        if (blockedSites.twitter) blockedNames.push('X/Twitter');
        if (blockedSites.instagram) blockedNames.push('Instagram');
        
        statusDiv.textContent = `Diblokir: ${blockedNames.join(', ')}`;
        statusDiv.className = 'status active';
      }
    });
  }
});