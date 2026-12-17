import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import IntroPR from './IntroPR';
import { MdOutlineWork } from 'react-icons/md';
import { IoPerson } from 'react-icons/io5';
import { FaPencilAlt } from 'react-icons/fa';
import IntroWork from './IntroWork';
import IntroStudy from './IntroStudy';

const tabsIconStyle = 'mr-2 text-lg';
const tabsContentStyle =
  'w-full h-[400px] md:h-[450px] px-2 py-4 mt-4 overflow-y-auto outline-none';

export default function IntroContentsArea() {
  return (
    <Tabs defaultValue="0" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="0">
          <IoPerson className={tabsIconStyle} />
          PR
        </TabsTrigger>
        <TabsTrigger value="1">
          <MdOutlineWork className={tabsIconStyle} />
          職務経歴
        </TabsTrigger>
        <TabsTrigger value="2">
          <FaPencilAlt className={tabsIconStyle} />
          学歴・資格
        </TabsTrigger>
      </TabsList>

      <TabsContent value="0" className={tabsContentStyle}>
        <div className="overflow-y-hidden">
          <IntroPR />
        </div>
      </TabsContent>
      <TabsContent value="1" className={tabsContentStyle}>
        <IntroWork />
      </TabsContent>
      <TabsContent value="2" className={tabsContentStyle}>
        <IntroStudy />
      </TabsContent>
    </Tabs>
  );
}
