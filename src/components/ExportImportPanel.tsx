import type { ChangeEvent } from 'react';
import { useCallback, useRef } from 'react';

import styles from './ExportImportPanel.module.css';

type ExportImportPanelProps = {
  onExport: () => void;
  onImport: (file: File) => void;
};

const ExportImportPanel = ({ onExport, onImport }: ExportImportPanelProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = useCallback((): void => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>): void => {
      const file = e.target.files?.[0];
      if (!file) return;
      onImport(file);
      e.target.value = '';
    },
    [onImport],
  );

  return (
    <div className={styles.panel}>
      <button type="button" className={styles.primaryButton} onClick={onExport}>
        Экспорт JSON
      </button>

      <button type="button" className={styles.primaryButton} onClick={handleImportClick}>
        Импорт JSON
      </button>

      <input
        ref={fileInputRef}
        className={styles.hiddenInput}
        type="file"
        accept="application/json,.json"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ExportImportPanel;
