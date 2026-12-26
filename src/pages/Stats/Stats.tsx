import { useEffect, useState } from "react";
import ConfirmModal from "../../components/common/ConfirmModal/ConfirmModal";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import StatsWidgetDesktop from "../../components/StatsWidget/StatsWidgetDesktop";
import StatsWidgetMobile from "../../components/StatsWidget/StatsWidgetMobile";
import "./Stats.css";
import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import {
  deleteRapidQuestion,
  getRapidQuestions,
} from "../../services/rapidQuestionService";
import Loading from "../../components/common/Loading/Loading";

function Stats() {
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [rapidQuestions, setRapidQuestions] = useState<RapidQuestion[]>([]);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const fetchRapidQuestions = async () => {
      try {
        const data = await getRapidQuestions();
        setRapidQuestions(data);
      } catch (error) {
        console.error("Failed to fetch rapid questions:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRapidQuestions();
  }, []);

  async function handleDelete(id: string | null) {
    if (!id) {
      return;
    }
    setIsLoading(true);

    try {
      await deleteRapidQuestion(id);
      setRapidQuestions((prev) => prev.filter((item) => item.id != id));
    } catch (error) {
      console.error("Failed to delete rapid question:", error);
    } finally {
      setPendingDeleteId(null);
      setIsLoading(false);
    }
  }

  return (
    <div className="stats">
      <PageHeader
        title="Stats"
        iconType="stats"
        ingress="Track engagement with your Rapid Questions. View the number of responses and the percentage breakdown of each answer."
      />
      <h2>Question History</h2>
      <p className="ingress">
        A list of all your published rapid questions and their results.
      </p>
      {rapidQuestions?.length ? (
        rapidQuestions.map((item) => (
          <div key={item.id}>
            <StatsWidgetDesktop
              question={item}
              onDelete={() => setPendingDeleteId(item.id)}
            />
            <StatsWidgetMobile question={item} />
          </div>
        ))
      ) : (
        <></>
      )}

      <ConfirmModal
        isOpen={pendingDeleteId !== null}
        onConfirm={() => handleDelete(pendingDeleteId)}
        onCancel={() => setPendingDeleteId(null)}
        title="Delete history?"
        confirmLabel="Confirm"
        cancelLabel="Cancel"
      >
        <p>
          Are you sure you want to delete your stats history? The stats and the
          responses will be permanently deleted.
        </p>
        <br />
        <p>This action cannot be undone.</p>
      </ConfirmModal>
      <Loading isLoading={isLoading} />
    </div>
  );
}

export default Stats;

/*
  // Stats.tsx
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  
  <StatsWidgetDesktop onDelete={() => setPendingDeleteId(id)} />
  <StatsWidgetMobile  onDelete={() => setPendingDeleteId(id)} />
  
  <ConfirmModal
    isOpen={pendingDeleteId !== null}
    title="Delete stats?"
    message="This cannot be undone."
    onConfirm={() => { deleteStats(pendingDeleteId); setPendingDeleteId(null); }}
    onCancel={() => setPendingDeleteId(null)}
  />
  
*/
