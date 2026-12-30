const aeroLabels={
 a:['Das Rennvelo vor dem Umbau','The road bike before the conversion'],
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
 <p>${tr('Ein LiDAR-Scan mit dem Handy lieferte das 3D-Modell des Lenkers. Daraus ergaben sich die Masse für die Klemme im CAD. Mit einem gedruckten Prototyp liess sich die Passform direkt am Lenker prüfen. Ein Teil der Klemme ist bereits aus Carbon laminiert.','A phone’s LiDAR sensor captured the shape of the handlebar. The resulting 3D model provided the dimensions for the clamp in CAD. A printed prototype made it possible to check the fit directly on the handlebar. One clamp component has already been laminated in carbon fibre.')}</p>
 <h3>${tr('Eine Armauflage mit PETG-Kern','An armrest with a PETG core')}</h3>
 <p>${tr('Die Idee für die Armauflage stammt von @openaerocockpit auf Instagram. Auf der Projektwebsite lässt sich die Form anpassen und anschliessend in PETG drucken. Bei dieser Variante ersetzt ein gedruckter PETG-Kern den Schaumkern der Vorlage. Er hält zugleich die beiden Carbonrohre für die Griffe in Position.','The armrest takes inspiration from @openaerocockpit on Instagram. The project website lets you customise the mould for printing in PETG. This version uses a printed PETG core in place of the original foam core. It also holds the two carbon grip tubes in position.')}</p>
 <h4>${tr('Laminataufbau von unten nach oben','Layup from bottom to top')}</h4>
 <div class="layup">${[0,1,2,1,0].map(i=>'<div>'+[tr('2 Lagen Carbon-Köpergewebe','2 plies of twill carbon fabric'),tr('1 Lage unidirektionale Carbonfasern','1 ply of unidirectional carbon fibre'),tr('Gedruckter PETG-Kern','Printed PETG core')][i]+'</div>').join('')}</div>
 <h3>${tr('Wie es weitergeht','Next steps')}</h3>
 <p>${tr('Ein möglicher nächster Schritt ist ein neuer Scan des Lenkers mit dem 3D-Scanner eines Kollegen. Auf dieser Basis liesse sich die Klemme für die Fertigung aus Aluminium neu konstruieren. Vielleicht lässt sich die Klemme nächstes Semester an der FHNW fräsen. Eine Alternative wäre, die Desktop-CNC dafür aufzurüsten.','A possible next step is to scan the handlebar again with a colleague’s 3D scanner and redesign the clamp for machining from aluminium. Milling might be possible at FHNW next semester. Another option would be to upgrade the desktop CNC mill.')}</p></section>`
}