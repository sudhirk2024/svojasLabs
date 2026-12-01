import { useMemo, useState } from 'react';
import { Layers } from 'lucide-react';
import { ARCHITECTURE_NODES } from '@/data/program';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LayerSelector } from './LayerSelector';
import { LayerDetail } from './LayerDetail';

export function ArchitectureSection() {
  const [activeId, setActiveId] = useState('postgres');

  const activeNode = useMemo(
    () => ARCHITECTURE_NODES.find((node) => node.id === activeId) ?? ARCHITECTURE_NODES[0],
    [activeId]
  );

  return (
    <Section id="architecture" tone="light" labelledBy="architecture-heading">
      <SectionHeading
        id="architecture-heading"
        eyebrow="What you will actually build"
        eyebrowIcon={<Layers className="h-3.5 w-3.5" aria-hidden="true" />}
        title="Production multi-tenant RAG & agentic pipeline"
        description="Most courses stop at toy notebooks. Inspect any layer below to see the exact enterprise components you will design, code and debug."
      />

      <div className="mt-10">
        <LayerSelector activeId={activeNode.id} onSelect={setActiveId} />
        <LayerDetail node={activeNode} />
      </div>
    </Section>
  );
}
