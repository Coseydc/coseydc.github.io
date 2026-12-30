const aeroLabels={
 a:['Mein Rennvelo vor dem Umbau','My road bike before the conversion'],
 b:['Lenker für den Scan vorbereitet','Handlebar prepared for scanning'],
 c:['Lenkerscan in RealityScan','Handlebar scan in RealityScan'],
 d:['Passprobe der gedruckten Klemmen','Test fit of the printed clamps'],
 e:['Beide Klemmen an der Platte','Both clamps on the plate'],
 f:['Form für die Carbonklemme','Mould for the carbon clamp'],
 g:['Klemmenteil direkt nach dem Entformen','Clamp component straight out of the mould'],
 h:['Geschliffenes Klemmenteil','Sanded clamp component'],
 i:['Open Aerocockpit · Entwurf mit Griffen und Armauflage','Open Aerocockpit · Grip and armrest concept'],
 j:['Vorlage von @openaerocockpit mit Schaumkern','Foam core reference from @openaerocockpit'],
 k:['Mehrteilige Druckform für die Armauflage','Printed mould sections for the armrest'],
 l:['Schleifen der Form','Sanding the mould'],
 m:['Ausgekleidete Form','Lined mould'],
 n:['Passprobe der Carbonrohre','Test fit of the carbon tubes'],
 o:['Kern und Rohraufnahmen im CAD','Core and tube sockets in CAD'],
 p:['Zuschnitte aus Carbongewebe','Carbon fabric cut to size'],
 q:['PETG-Kern mit eingesetzten Carbonrohren','PETG core with the carbon tubes in place'],
 r:['Carbongewebe und Kernteile vor dem Laminieren','Carbon fabric and core sections before layup'],
 s:['Armauflage im Vakuumsack','Vacuum-bagged armrest'],
 M:['Lenkerscan','Handlebar scan'],C:['Klemme V2','Clamp V2'],F:['Klemmform','Clamp mould'],P:['Formsegmente','Mould sections'],K:['PETG-Kern','PETG core'],V:['Vakuum','Vacuum bagging']
}
function aeroDetails(){
 return `<section class="aeroStory"><h3>${tr('Vom Scan zur Klemme','From scan to clamp')}</h3>
 <p>${tr('Mit dem LiDAR-Sensor meines Handys habe ich den Lenker gescannt. Anhand des 3D-Modells habe ich die Klemme im CAD dimensioniert und einen Prototyp gedruckt, um die Passform direkt am Lenker zu prüfen. Einen Teil der Klemme habe ich bereits in einer Form aus Carbon laminiert.','I scanned the handlebar with my phone’s LiDAR sensor. I used the scan to size the clamp in CAD, then printed a prototype to check the fit on the handlebar. I’ve already laminated one of the clamp components in carbon fibre using a mould.')}</p>
 <h3>${tr('Eine Armauflage mit PETG-Kern','An armrest with a PETG core')}</h3>
 <p>${tr('Über Instagram bin ich auf @openaerocockpit gestossen. Auf der Projektwebsite lässt sich die Form anpassen und anschliessend in PETG drucken. Für meine Armauflage habe ich den Schaumkern der Vorlage durch einen gedruckten PETG-Kern ersetzt. Er hält zugleich die beiden Carbonrohre für die Griffe in Position.','I found @openaerocockpit on Instagram. The project website lets you customise the mould for printing in PETG. For my armrest I replaced the original foam core with a printed PETG core that also holds the two carbon grip tubes in position.')}</p>
 <h4>${tr('Laminataufbau von unten nach oben','Layup from bottom to top')}</h4>
 <div class="layup">${[0,1,2,1,0].map(i=>'<div>'+[tr('2 Lagen Carbon-Köpergewebe','2 plies of twill carbon fabric'),tr('1 Lage unidirektionale Carbonfasern','1 ply of unidirectional carbon fibre'),tr('Gedruckter PETG-Kern','Printed PETG core')][i]+'</div>').join('')}</div>
 <h3>${tr('Wie es weitergeht','Next steps')}</h3>
 <p>${tr('Ich überlege, den Lenker mit dem 3D-Scanner eines Kollegen nochmals aufzunehmen und die Klemme für die Fertigung aus Aluminium neu zu konstruieren. Vielleicht kann ich sie nächstes Semester an der FHNW fräsen. Eine weitere Möglichkeit wäre, meine Desktop-CNC aufzurüsten.','I’m considering scanning the handlebar again with a friend’s dedicated 3D scanner and redesigning the clamp for machining from aluminium. I may be able to mill it at FHNW next semester. Another option is to upgrade my desktop CNC mill.')}</p></section>`
}