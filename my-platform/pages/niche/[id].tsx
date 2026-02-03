import { useRouter } from 'next/router';
import NicheRoom from '../../components/NicheRoom';

const NichePage = () => {
  const router = useRouter();
  const { id } = router.query;

  if (!id) return <div>Loading...</div>;

  return <NicheRoom roomId={id as string} />;
};

export default NichePage;
