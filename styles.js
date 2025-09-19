// In your vectorTileLayerStyles object, add these styles:
const vectorTileLayerStyles = {
  // Handle roads with network property
  'road': function(properties) {
    const network = properties.network;
    if (network === 'road') {
      const cls = properties.class;
      if (cls === 'primary') {
        return { color: '#ff6b6b', weight: 3, opacity: 0.9 };
      } else if (cls === 'secondary') {
        return { color: '#ffa726', weight: 2, opacity: 0.8 };
      }
    }
    return { color: '#cccccc', weight: 1, opacity: 0.5 }; // Default for other roads
  },

  // Handle land features with class/subclass
  'landuse': function(properties) {
    const cls = properties.class;
    const subclass = properties.subclass;
    
    if (cls === 'wood' && subclass === 'forest') {
      return { fillColor: '#4caf50', fillOpacity: 0.8, weight: 0 };
    } else if (cls === 'farmland' && subclass === 'orchard') {
      return { fillColor: '#d7ccc8', fillOpacity: 0.7, weight: 0 };
    } else if (cls === 'grass') {
      if (subclass === 'scrub' || subclass === 'grass') {
        return { fillColor: '#aed581', fillOpacity: 0.6, weight: 0 };
      }
    }
    return { fillColor: '#cccccc', fillOpacity: 0.2, weight: 0 }; // Default for other landuse
  },

  // Handle water features
  'water': function(properties) {
    const cls = properties.class;
    if (cls === 'ocean') {
      return { fillColor: '#64b5f6', fillOpacity: 0.7, weight: 0 };
    }
    return { fillColor: '#64b5f6', fillOpacity: 0.5, weight: 0 }; // Default for other water
  }
}