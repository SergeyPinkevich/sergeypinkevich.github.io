/**
 * Platform detection — mobile-only iOS/Android switch
 */
(function () {
  'use strict';

  const iosSection = document.getElementById('ios-section');
  const androidSection = document.getElementById('android-section');

  if (iosSection && androidSection) {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
    // Check if device is Android
    if (/android/i.test(userAgent)) {
      androidSection.classList.add('active');
      iosSection.classList.remove('active');
    } else {
      // Default to iOS for iOS devices and as fallback
      iosSection.classList.add('active');
      androidSection.classList.remove('active');
    }
  }

  /**
   * Sync status bar time with actual device time
   */
  function updateTime() {
    var now = new Date();
    // Use the default locale but ensure a short format without seconds
    var formattedTime = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    document.querySelectorAll('.status-time').forEach(function (el) {
      el.textContent = formattedTime;
    });
  }

  updateTime();
  setInterval(updateTime, 1000);
})();
