var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Clusters_1 = new ol.format.GeoJSON();
var features_Clusters_1 = format_Clusters_1.readFeatures(json_Clusters_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clusters_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clusters_1.addFeatures(features_Clusters_1);
var lyr_Clusters_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clusters_1, 
                style: style_Clusters_1,
                popuplayertitle: 'Clusters',
                interactive: true,
                title: '<img src="styles/legend/Clusters_1.png" /> Clusters'
            });
var group_Maps = new ol.layer.Group({
                                layers: [lyr_GoogleSatelliteHybrid_0,],
                                fold: 'close',
                                title: 'Maps'});

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_Clusters_1.setVisible(true);
var layersList = [group_Maps,lyr_Clusters_1];
lyr_Clusters_1.set('fieldAliases', {'Barangay': 'Barangay', 'Cluster': 'Cluster', 'Latitude': 'Latitude', 'Longtitude': 'Longtitude', });
lyr_Clusters_1.set('fieldImages', {'Barangay': 'TextEdit', 'Cluster': 'TextEdit', 'Latitude': 'TextEdit', 'Longtitude': 'TextEdit', });
lyr_Clusters_1.set('fieldLabels', {'Barangay': 'no label', 'Cluster': 'no label', 'Latitude': 'no label', 'Longtitude': 'no label', });
lyr_Clusters_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});