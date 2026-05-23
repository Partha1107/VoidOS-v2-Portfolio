import Silk from '../components/Silk/Silk';

function BackgroundPage() {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, backgroundColor: '#000', zIndex: -1 }}>
      <Silk
        speed={13}
        scale={1.2}
        color="#3B82F6"
        noiseIntensity={1.5}
        rotation={0}
      />
    </div>
  );
}

export default BackgroundPage;