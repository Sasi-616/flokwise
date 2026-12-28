---
title: "Connecting Your Biometric Device To Payroll"
meta_title: "Biometric Attendance and Payroll - Flokwise Blog"
description: "How punches travel from an attendance device into payroll, and the approvals to finish before each run."
date: 2026-12-28T05:00:00Z
image: "/images/flokwise/blog-biometric.png"
author: "Flokwise Team"
author_image: "/images/flokwise/avatar.png"
tag: "Attendance"
read_time: "1 min read"
categories: ["Attendance"]
tags: ["biometric", "attendance"]
draft: false
---

Copying punches from a device to a spreadsheet takes time and invites mistakes. Flokwise works with devices including eSSL, ZKTeco, Hikvision, Matrix and Realtime, so you can keep the hardware you already own.

## Four Ways To Bring Punches In

Cloud ADMS push sends each punch from the device to Flokwise, usually within 30 seconds. LAN sync suits devices that cannot reach the internet directly. A REST API is available on request for custom systems, and CSV import is the fallback for sites without a network.

To use ADMS push, find your Cloud Push URL in Flokwise and enter it in the device's ADMS or Cloud Server settings. Then map each device user ID to the right employee.

## Close Attendance Before Payroll

- Approve pending regularisations for missed punches
- Approve overtime, because only approved hours reach payroll
- Clear leave requests for the month

Anything still pending will not be counted correctly. Read more in the [attendance and leave guide](https://docs.flokwise.in/admin-guide/attendance-and-leave/).
