import { useAurel } from '../store';
import { useSwipeBack } from '../lib/hooks';
import { BackButton, LangSwitch, ProgressLine } from '../components/ui';
import CreateAccount from './steps/CreateAccount';
import Verify from './steps/Verify';
import HomeSetup from './steps/HomeSetup';
import Preorder from './steps/Preorder';

export default function Flow({ onClose, onComplete, onSignedIn, editMode = false, existingOrder = null }) {
  const { t, draft, setStep, updateHome, toast } = useAurel();
  const step = draft?.step ?? 1;

  const back = () => {
    if (editMode || step <= 1) {
      onClose();
      return;
    }
    setStep(step - 1);
  };

  useSwipeBack(back);

  const finishHome = (home) => {
    if (editMode && existingOrder) {
      const updated = updateHome(existingOrder.user.id, home);
      toast(t('toast.homeSaved'));
      onComplete({ user: updated || existingOrder.user, preorder: existingOrder.preorder });
      return;
    }
    setStep(4);
  };

  const body = (() => {
    if (step === 1) return <CreateAccount onNext={() => setStep(2)} onSignedIn={onSignedIn} />;
    if (step === 2) return <Verify onNext={() => setStep(3)} />;
    if (step === 3) return <HomeSetup onNext={finishHome} editMode={editMode} />;
    return <Preorder onConfirm={onComplete} />;
  })();

  return (
    <div className="screen flow">
      <div className="flow-top">
        <BackButton onClick={back} />
        <ProgressLine step={editMode ? 3 : step} />
        <LangSwitch />
      </div>
      <div className="step-host" key={`${editMode ? 'edit' : 'flow'}-${step}`}>
        {body}
      </div>
    </div>
  );
}
