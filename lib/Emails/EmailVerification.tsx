import * as React from 'react'

import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Link,
  Tailwind,
} from '@react-email/components'

type Props = {
  name: string
  verificationUrl: string
  projectName: string
}

export const EmailVerifyTemplate = ({ name, verificationUrl, projectName }: Props) => {
  return (
    <Html lang="en" dir="ltr">
      <Tailwind>
        <Head />
        <Body className="bg-gray-100 font-sans py-[40px]">
          <Container className="bg-white rounded-[8px] shadow-sm max-w-[600px] mx-auto px-[32px] py-[40px]">
            <Section>
              <Text className="text-[24px] font-bold text-gray-900 mb-[16px] mt-0">
                Hello {name},
              </Text>

              <Text className="text-[16px] text-gray-700 mb-[32px] mt-0 leading-[24px]">
                Thanks for signing up! Please verify your email to complete your registration.
              </Text>

              <Section className="text-center mb-[32px]">
                <Button
                  href={verificationUrl}
                  className="bg-blue-600 text-white px-[32px] py-[16px] rounded-[8px] text-[16px] font-semibold no-underline box-border inline-block"
                >
                  Verify Email
                </Button>
              </Section>

              <Text className="text-[14px] text-gray-600 mb-[32px] mt-0 leading-[20px]">
                If the button above doesn&apos;t work, copy and paste this link into your browser:
              </Text>

              <Text className="text-[14px] text-blue-600 mb-[32px] mt-0 break-all">
                <Link href={verificationUrl} className="text-blue-600 underline">
                  {verificationUrl}
                </Link>
              </Text>

              <Text className="text-[16px] text-gray-700 mb-[8px] mt-0">Cheers,</Text>

              <Text className="text-[16px] text-gray-700 mb-[32px] mt-0">
                The {projectName} Team
              </Text>
            </Section>

            <Section className="border-t border-gray-200 pt-[24px]">
              <Text className="text-[12px] text-gray-500 text-center m-0">
                © {new Date().getFullYear()} {projectName}. All rights reserved.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

export default EmailVerifyTemplate
