import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { Screen } from '@/components/layout/Screen';
import { Header } from '@/components/layout/Header';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Chips } from '@/components/ui/Chips';
import { EventRepository } from '@/repositories/EventRepository';
import { dateValide, heureValide } from '@/utils/validation';
import { erreur } from '@/utils/confirm';
import { toISO } from '@/utils/date';

export function EventForm({ id, date }: { id?: number; date?: string }) {
  const db = useSQLiteContext();
  const [f, setF] = useState({ title: '', date: date ?? toISO(), start: '10:00', end: '11:00', category: 'Travail', location: '', notes: '', repeat: 'none', until: '' });
  useEffect(() => { if (id) EventRepository.parId(db, id).then(e => { if (e) { const { id: _, ...v } = e; setF(v); } }); }, [db, id]);
  const champ = (k: keyof typeof f, label: string) => <Input label={label} value={f[k]} onChangeText={v => setF(p => ({ ...p, [k]: v }))} />;
  const valider = async () => {
    if (!f.title.trim()) return erreur('Saisissez un nom.');
    if (!dateValide(f.date) || (f.until && (!dateValide(f.until) || f.until < f.date))) return erreur('Dates au format AAAA-MM-JJ, la fin après le début.');
    if (!heureValide(f.start) || !heureValide(f.end) || f.end <= f.start) return erreur('Heures au format HH:MM, la fin après le début.');
    await EventRepository.enregistrer(db, f, id);
    router.back();
  };
  return (
    <Screen retour>
      <Header titre={id ? 'Modifier l’événement' : 'Ajouter un événement'} />
      {champ('title', 'Nom')}{champ('date', 'Date (AAAA-MM-JJ)')}{champ('start', 'Début')}{champ('end', 'Fin')}
      <Chips options={['Travail', 'Concentration', 'Personnel', 'Santé'].map(c => [c, c])} actifs={f.category} onPress={category => setF({ ...f, category })} />
      <Header titre="Répétition" />
      <Chips options={[['none', 'Jamais'], ['daily', 'Jour'], ['weekly', 'Semaine'], ['monthly', 'Mois']]} actifs={f.repeat} onPress={repeat => setF({ ...f, repeat, until: repeat === 'none' ? '' : f.until })} />
      {f.repeat !== 'none' && champ('until', 'Jusqu’au (facultatif)')}
      {champ('location', 'Lieu')}{champ('notes', 'Notes')}
      <Button titre="Enregistrer l’événement" onPress={valider} />
    </Screen>
  );
}
